# spec02 learnings — four bug reports, one real root cause

`spec02.md` listed four complaints. Three were straightforward implementation gaps
from the redesign. The fourth ("tab switching feels slow") turned out to be the
interesting one, and it was **not** what I would have guessed.

---

## 1 · The card spread — I had silently dropped a whole interaction

**What was wrong:** `Projects.dc.html` presents projects as a *deck* — cards stacked
and fanned at rest, spreading apart when you hover the deck, with the hovered card
lifting and squaring up. I had implemented a plain 2-column grid.

This wasn't a subtle miss. It was the most distinctive interaction on the page and I
skipped it because when I first read `Projects.dc.html` I read the **markup** and
moved on. The geometry lives in the `<script data-dc-script>` block at the bottom of
the file, in `_deck()`. Reading only the markup of a `.dc.html` file gives you the
static shape and none of the behaviour.

**Lesson:** for these prototypes, the `<script>` tail is not optional context — it is
where every derived value (transforms, spread math, hover state) is defined. The
markup is the skeleton; the script is the spec.

**The geometry**, transcribed rather than re-invented:

```
d = i - (n-1)/2                     // offset from the middle card
collapsed   x = d·18    y = |d|·11   rot = d·5
spread      x = d·gap   y = |d|·5    rot = d·2
lifted      y -= 24     rot = 0      scale = tight ? 1.02 : 1.04
gap = clamp(56, 152, (deckW - 258 - 16) / (n-1))
```

The `gap` clamp is the part worth keeping: the spread is bounded by the **measured**
container width, so the deck never overflows regardless of project count. I measure
with a `ResizeObserver` rather than a resize listener, because the container can
change width without the window doing so.

**Where I deliberately diverged.** The prototype is a hover-only interaction with six
hard-coded cards. Real constraints it doesn't account for:

- **Touch has no hover**, so the deck can never spread on a phone — the content would
  be permanently stacked and unreadable.
- The deck needs roughly 850px of width before the fan reads as anything but a pile.

So the deck renders at `≥850px` and the card grid renders below it. Both are driven
by the same filter state. This is the one place I chose robustness over literal
fidelity, and I noted it in the component comment so the next person knows it was a
decision, not an oversight.

A nice side effect of the lazy shader work below: the hidden branch is `display:none`,
so it never intersects, so it never creates a WebGL context. The dual render costs
DOM but no GPU.

---

## 2 · The home project card was missing its shader

**What was wrong:** in `Home.dc.html` each card's media well runs *its own* flow-field
shader — four configs cycled across the grid so the cards never read as one repeated
texture:

```js
{ iterations: 12, scale: 3,   flowSpeed: [0.5, 0.8] }
{ iterations: 10, scale: 4,   flowSpeed: [1, 0.2]   }
{ iterations: 14, scale: 2.4, flowSpeed: [0.2, 1.1] }
{ iterations: 11, scale: 3.4, flowSpeed: [0.8, 0.6] }
```

I had used the dotted-pattern placeholder instead. Fixed by passing an `index` to
`ProjectCard` and cycling the configs, with the radial mask from the prototype so the
shader *fades* into the well rather than being clipped by it.

**The thing I had to think about:** the prototype has no real images, so it always
shows a shader. Our projects have `cover_image`. I render the cover when present and
the shader when not — the shader is the designed empty state for the well, not a
decoration to stack under photography.

**The cost this exposed.** Home now wants six WebGL contexts (hero + four cards +
contact card). I was creating every context on mount. Browsers cap contexts per page
(~16 in Chrome) and each one costs real setup time, so six eager contexts on one route
is both a stall and a cliff you can fall off. `ShaderBackdrop` now waits for its own
`IntersectionObserver` before calling `import("ogl")` — on load only the hero
initialises, the rest spin up as they scroll in. The static radial gradient underneath
is always painted, so a context that never initialises still looks right.

---

## 3 · The X and LinkedIn icons — two independent bugs stacked

Both had to be fixed for the icons to appear:

**Bug one: `x.svg` has no `viewBox`.** The vendored file is
`<svg width="300" height="271">` with no `viewBox`. Rendering it in a 14px box does
**not** scale it down — with no viewBox there is no coordinate mapping, so the browser
shows the top-left 14×14 corner of a 300×271 canvas. Effectively blank.
`linkedin.svg` *does* carry a viewBox, which is why it behaved differently and made
the bug look inconsistent.

**Bug two: the `dark:` variant was never wired up.** Neither file sets `fill`, so both
default to black — invisible on the dark background. I had "handled" that with
`dark:invert`. But **Tailwind v4's `dark:` variant defaults to
`prefers-color-scheme`**, and this site switches themes with a `.dark` class on
`<html>`. So `dark:invert` was tracking the OS setting, not the toggle — it would have
been wrong even where the icon was visible.

Fixed both properly: the marks are now inline SVG components in `Icon.tsx` (alongside
the GitHub mark, which was already inline because Lucide dropped brand icons), with
correct `viewBox` and `fill="currentColor"`. They inherit `.icobtn`'s colour, so they
follow the theme with no variant at all.

I also registered the variant, since a future `dark:` utility would hit the same trap:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

**Lesson:** an `<img>` at a fixed size silently lies about SVGs without a viewBox, and
"looks fine in light mode" is not evidence a theme-dependent asset is correct.

---

## 4 · "Tab switching feels slow" — measure, don't guess

This is the one I'd have gotten wrong by reasoning alone.

**My initial suspects,** in order of confidence: the 800ms reveal animation; the
whole-body `MutationObserver` in `RevealObserver`; the WebGL contexts; dev-mode
compilation. All plausible. Two were real problems. **Neither was the cause.**

### Measuring

A client-side navigation fetches an RSC payload, so that's what I timed:

```bash
curl -o /dev/null -w '%{time_total}' -H 'RSC: 1' http://localhost:3000/about
```

Production build, warm:

```
/projects  1.03s     /about  0.50s     /now   0.47s
/writing   0.42s     /timeline 0.35s   /uses  0.34s
```

Repeated hits stayed flat at ~350ms — so not warm-up. A static asset served in **5ms**,
so the server itself was fine.

**The measurement that cracked it:** `/uses` (simple lists) and `/about` (full MDX +
Shiki compilation) both cost ~350ms. If rendering were the bottleneck the MDX page
would be far slower. Identical timings meant the cost was in something **shared** —
and ~300ms is suspiciously exactly one network round trip to Supabase.

The shared thing is `(public)/layout.tsx`, which reads settings + posts + projects to
populate ⌘K. On **every** request.

Confirmed by diffing the served HTML against the build-time prerender in
`.next/server/app/about.html` — they differed, so the page was being rendered per
request, not served from cache.

### Why the pages weren't cached, despite `export const revalidate = 300`

Because `revalidate` governs the *rendered route* cache, and this is Next 16. Per
`node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md`:
`fetch` is not cached by default, and **non-`fetch` data access is not cacheable at
all without being told to be**. Every one of our readers is a Supabase client call,
not a `fetch`, so Next had no way to cache it and the route blocked on live data each
time. The build output happily says `○ Static` — that describes what happened at build
time, not what happens per request.

Reading the vendored docs (as `AGENTS.md` insists) is what settled this. The
documented tool for non-`fetch` data on this config is `unstable_cache`.

### The fix

Every public reader in `lib/data.ts` is wrapped:

```ts
export const getSettings = cached(getSettingsUncached, "getSettings");
```

all tagged `PUBLIC_TAG`, so one call invalidates the whole public read layer.

**Result, verified the same way I diagnosed it:**

| | before | after |
|---|---|---|
| `/projects` | 1030ms | **6.7ms** |
| `/about` | 500ms | **8.1ms** |
| `/writing` | 420ms | **5.4ms** |
| `/uses` | 340ms | **5.1ms** |

Roughly 50–100×. (I briefly recorded "0.0003s" — that was a dead server returning
`http=000`, not a fast response. Sub-millisecond numbers are a smell, not a win;
checking the status code and byte count caught it.)

### `updateTag`, not `revalidateTag`

Caching the read layer breaks the CMS unless publishing busts it. Two Next 16 details:

- `revalidateTag(tag)` — the single-argument form is **deprecated**; it now requires a
  profile, and the recommended `'max'` gives *stale-while-revalidate*.
- Stale-while-revalidate is wrong for publishing. The editor hits publish and would be
  served back the version they just replaced.

`updateTag(tag)` expires immediately and is documented for exactly this
"read-your-own-writes" case. It's Server-Action-only, which is where
`revalidatePublic()` runs.

`revalidatePath` alone would not have been enough — it drops the rendered HTML but
would re-render it from still-cached data.

### The two real problems that weren't the cause

Both were worth fixing regardless:

- **`RevealObserver` re-scanned the entire document on every DOM mutation** —
  `MutationObserver(childList, subtree)` on `document.body` calling `querySelectorAll`,
  while shader canvases and hover states mutate constantly. Now batched into one rAF
  and only walking nodes that were actually added.
- **New content sat at `opacity: 0` through two async hops** (MutationObserver → IO →
  callback) before revealing. Anything already in the viewport is now revealed
  **synchronously** on discovery, with the observer reserved for below-the-fold.

I also moved the hidden state behind a `.reveal-ready` class set by the pre-paint boot
script. Previously `[data-reveal] { opacity: 0 }` was unconditional — if that JS ever
failed, every marked element on the site would be **permanently invisible**. Now the
hiding only applies when the code that un-hides it is running.

---

## What I'd carry forward

1. **Read the `<script>` tail of `.dc.html` files.** The markup is half the spec.
2. **Identical timings across different-cost pages point at shared work.** That single
   comparison found the root cause faster than any amount of reasoning about
   animations.
3. **Verify the response, not just the clock.** `http=000` in 0.3ms looks like a
   triumph.
4. **In Next 16, "static" in build output ≠ cached at runtime.** Non-`fetch` data
   needs `unstable_cache` (or `'use cache'`) or the route blocks on it every request.
5. **A progressive-enhancement switch belongs on anything that hides content.** Default
   to visible; let JS opt into hiding.

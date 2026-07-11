# spec01 learnings — how i thought while building this

This is the full implementation of `spec01.md`: schema + RLS, the entire public site
(11 pages + SEO surface), and the entire admin CMS, all matched to the design handoff.
Below is the actual thought process, in the order it happened — including the wrong
turns and why the final shape is what it is.

---

## 1 · Read everything before writing anything

The single highest-leverage hour was spent **extracting ground truth** before touching code:

- **`design/design-system/_ds_bundle.js` is the real pixel spec.** The `.dc.html`
  prototypes import their components from this bundle, so the exact paddings, font
  sizes, hover transforms, and color tokens for all 30 components (Button, ProjectCard,
  PostRow, CommandPalette, Toc, Toast…) live there as plain JSX. I read the whole
  bundle and treated it as the component contract — no guessing, no inventing.
- **The prototypes share one chrome.** Every page repeats the same header/footer, so I
  extracted only each page's `<main>` + `<style>` with `sed` instead of re-reading
  400KB of HTML. The unique CSS classes (`fchip`, `urow`, `toclink`, `.article`,
  `codewrap`, `adm-*`) came from those style blocks and were ported **verbatim** into
  `globals.css`.
- **`AGENTS.md` said "this is NOT the Next.js you know" — it wasn't kidding.** I read
  the vendored docs in `node_modules/next/dist/docs` before writing a line. That's how
  I learned about `cacheComponents`, the new `revalidateTag(tag, "max")` signature,
  `updateTag`, and confirmed `proxy.ts` had already replaced `middleware.ts` in the
  scaffold.

**Lesson:** when a handoff includes a component bundle, read the bundle, not the
screenshots. Screenshots tell you what; the bundle tells you exactly how much.

---

## 2 · The three architecture decisions that shaped everything

### 2.1 Classic ISR instead of `cacheComponents`

Next 16 offers a new caching model (`cacheComponents: true` + `'use cache'` +
`cacheTag`). I deliberately **didn't** enable it. The spec's need is simple: static
public pages, revalidated on publish. The classic path — `export const revalidate = 300`
per page, `generateStaticParams` for slugs, `revalidatePath()` in the publish server
action — does exactly that with far less novelty risk. The build output confirms the
shape: every public page is `○ (Static)` / `● (SSG)`, every admin page is `ƒ (Dynamic)`.

### 2.2 Two Supabase clients, and why that's load-bearing

The scaffold's `lib/supabase/server.ts` reads auth cookies. **Any page that touches
`cookies()` becomes dynamic** — which would silently destroy ISR for the whole public
site. So:

- `lib/supabase/public.ts` — a **cookie-free anon client** used by every public page.
  RLS means it can only ever see `published = true` rows, so there's no security cost.
- `lib/supabase/server.ts` — the cookie client, used **only** in `/admin` and server
  actions.

This split is invisible in the UI but it's the difference between a static site and an
accidentally-dynamic one.

### 2.3 One MDX renderer, and the trick that makes preview == production

The spec's hardest invariant: the admin editor preview must render **identically** to
the published page. Both call `renderMdx()` in `lib/mdx` — but how do you get an RSC
render into a client-side editor pane?

- First idea: a route handler that does `renderToStaticMarkup()`. **Next 16 refuses to
  compile `react-dom/server` imports in app-router code.** Dead end, by design.
- Final answer: a **server action that returns JSX**. `renderPreview(body)` runs
  `renderMdx()` on the server and returns the React tree over the RSC wire; the editor
  just renders `{previewNode}`. It's not "similar HTML" — it's the *same tree* the
  public page renders.

The prerequisite for that: **every component in the MDX map must be a server
component.** So the code-block copy button is a plain `<button data-copy-code>` and one
delegated listener (`CodeCopyListener`) in the layout handles all of them. No client
components inside the MDX tree → the tree serializes cleanly for both surfaces.

---

## 3 · Design-system translation strategy

- **Hover states live in CSS, not JS.** The design bundle implements hovers with React
  `useState` — fine in a styleguide, wrong in a server-components app. Every hover/press/
  focus behavior became a CSS class in `globals.css` (`.btn-*`, `.card-lift`, `.fchip`,
  `.icobtn`, `.postrow`…). Result: cards, buttons, and rows stay server components and
  the interaction still matches the prototype pixel-for-pixel.
- **Never a raw hex in a component.** Everything references `var(--…)` tokens or the
  Tailwind names mapped in `globals.css` (`bg-surface`, `text-ink-muted`, `border-line`).
  The one exception is `app/icon.svg` — a favicon can't read CSS custom properties.
- **The eyebrow motif** (mono uppercase label + 7px ember dot with halo) — the QA
  report said it was missing from the handoff, but the prototypes actually use it
  everywhere. It became one `<Eyebrow>` component reused on every section, and the same
  dot doubles as the timeline node — exactly as §4.6 specifies.
- **Theme toggle without hydration mismatch:** which icon (sun/moon) shows is decided
  by CSS (`html[data-theme="dark"] .ic-sun { display: block }`), not by React state, so
  the server can render it without knowing the theme.
- **Empty states are designed, not incidental.** §9 says components must degrade
  gracefully, so the data layer returns `[]`/`null` when Supabase is missing or empty
  and every collection renders its lowercase, on-voice empty state ("the shelf fills up
  as you ship"). This is also what makes the repo build and run with zero configuration.

---

## 4 · Fights with Next 16 (and how each ended)

| Fight | Outcome |
|---|---|
| JSX in `lib/seo.ts` | Turbopack won't parse JSX in `.ts` — renamed to `seo.tsx`. Obvious in hindsight; the error message was not. |
| `react-dom/server` in a route handler | Banned outright. Replaced with a JSX-returning server action (see §2.3) — genuinely better than the workaround I wanted. |
| `rehype-mermaid` imports `playwright` at module load | Build fails even if no diagram exists. Fix: `serverExternalPackages` in `next.config.ts` + **lazy `import()` only when the MDX source contains a ` ```mermaid ` fence**. Diagrams work the moment playwright is installed; nothing else ever pays for it. |
| New React compiler lint rules | `eslint-config-next` now enforces: no `new Date()` in a component body, no ref writes during render, no `setState` directly in effects. My "keep a draft object in a ref updated each render" autosave pattern was rejected — rewritten as a `buildDraft()` closure + `doSave(draft)` that returns the saved id. The rewritten version is honestly cleaner. |
| `params`/`searchParams` are Promises | Every dynamic page does `const { slug } = await params`. Easy, but easy to forget. |
| `revalidateTag` single-arg is deprecated | I use `revalidatePath()` for the small fixed set of affected routes on publish; `updateTag` exists for read-your-own-writes but path revalidation is sufficient at this scale. |
| Google Fonts fetch flaked once during build | `next/font` fetch failure is transient — retry before assuming the config is wrong. |

---

## 5 · Choices you should know about (and could revisit)

1. **Singleton editing lives in `/admin/settings`.** The spec's route map has no
   `/admin/pages`, but §3.5 singletons (about/now/uses) must be authorable. I put them
   in Settings as grouped cards with one save each. Deep-nested jsonb (experience,
   values, uses groups) is edited as **validated JSON textareas** for v1 — the now-page
   blocks got a proper structured editor because they're the most frequently updated.
   Structured editors for the rest are a clean later upgrade.
2. **`metric` column added to projects** (not in the spec's field list). The design's
   ProjectCard and project hero both show metric pills ("gemma-2b · Q4 · 100% offline");
   the data has to live somewhere. Pipe-separated in one text column, split in the UI.
3. **Newsletter capture is real but minimal.** A `subscribers` table with an
   anon-INSERT-only RLS policy. No provider integration (that's Phase 4) — but emails
   aren't thrown away either.
4. **Contact form's message field was dropped.** Spec says "≤ 1 message field"; with no
   email-sending backend in scope, a field that pretends to send would be dishonest.
   Email-copy + socials cover the page's job.
5. **⌘K search is index-based, not full-text.** The palette gets pages + published
   titles from the layout's server fetch and fuzzy-filters client-side. At personal-site
   scale this is indistinguishable from "real" search and costs zero infrastructure.
6. **OG images fetch fonts from Google at request time** with a try/catch fallback to
   system serif — offline dev still returns an image, production gets Fraunces +
   Sacramento. The route follows `OGCard.dc.html` (kind pill · big title · signature ·
   path).
7. **Milestone editor is a plain form, not the two-pane shell.** No MDX body → no
   preview pane needed. The spec says "reuse the shell"; the parts that exist for MDX
   would be dead weight.

---

## 6 · Security model in one paragraph

`src/proxy.ts` (Next 16's middleware successor) redirects unauthenticated `/admin/*`
traffic — but it's **UX only**. Every server action re-checks `getUser()` before
touching data, and underneath all of it RLS is the real barrier: anon reads
`published = true` only, `authenticated` (the single owner) has full CRUD, storage
buckets are public-read/owner-write. Even if the proxy were deleted, nothing
unpublished leaks and nothing can be written.

---

## 7 · What's NOT done (deliberately)

- **No Supabase project is connected** — there's no `.env.local`. The site builds and
  runs fully (empty states everywhere, admin login explains what to configure). To go
  live: create the project → run `supabase/migrations/0001_init.sql` → create the one
  owner user (Auth → Users) → fill `.env.local` → author real content in `/admin`.
- **Mermaid rendering** needs a one-time `npm i playwright && npx playwright install
  chromium` on the machine that publishes diagram-bearing posts.
- **Analytics** is a one-env-var Plausible embed (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN`); the
  dashboard "analytics card" links out rather than charting fake data.
- **Deferred per spec:** comments, scheduled publishing, media crop UI, newsletter
  provider, version-history UI.

---

## 8 · If I were doing it again

- I'd still spend the first hour on extraction — it's why zero components needed a
  second visual pass.
- I'd reach for "server action returns JSX" **immediately** for any preview-parity
  problem. It's the cleanest pattern in the whole codebase and it fell out of a
  compiler error.
- The `.dc.html` prototypes' inline styles are unminified truth; the screenshots folder
  is only useful for confirming overall balance. Trust the styles.
- Next 16's lint ruleset effectively enforces React-compiler-safe code. Fighting it
  produced better patterns every single time — don't reach for `eslint-disable` first.

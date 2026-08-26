<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project notes

- Spec: `spec/spec00.md`. Structure + next steps: `README.md`.
- Design ground truth: `design/design-system/readme.md` — the Portfolio
  Design System (Geist + Fraunces, strict black-and-white). Page mocks:
  `design/prototypes/*.dc.html` — match them pixel-perfectly, but don't copy
  their internal markup structure.
  - **Sentence case everywhere**, never title case, never all-caps. First
    person, no superlatives. Curly apostrophes, en dashes, no em dashes in
    headlines. One emoji at most, ever.
  - **No brand hue.** Everything between black and white is the foreground at
    N% alpha: `--fg-8` borders, `--fg-65` secondary text, `--fg-2` panel
    tints. The only colours are the focus ring and `--accent-warm` (status
    dots, timeline markers) — never accent text or fills.
  - The serif (Fraunces) is for section and page headlines only — never body
    copy or UI. Weights are 400/500/600; no bold, no light.
  - Signature card: 32px outer shell, 6px passe-partout, 26px inner surface.
    Border-only definition is the default; shadows are secondary, two tiers.
  - Motion: one curve, `--ease-out-quint`. Hovers lift 4px, images zoom 1.06,
    entrances are scale-unblur. **No press states** — hover plus focus ring.
- Never hard-code colors/spacing — use the CSS tokens (`src/styles/tokens/`)
  or the Tailwind names mapped in `src/app/globals.css` (page/fg/hairline/…).
  The bottom of `tokens/colors.css` holds a **migration shim** aliasing the
  previous ember system's names onto this one; don't reach for those in new
  code, and delete the block once nothing resolves against it.
- All MDX rendering goes through `src/lib/mdx` — never a second pipeline;
  that invariant is what keeps admin preview identical to published pages.
- Auth: `src/proxy.ts` (Next 16 proxy, not `middleware.ts`) gates `/admin/*`;
  RLS is the real write barrier — never rely on the proxy alone.

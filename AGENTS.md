<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project notes

- Spec: `spec/spec00.md`. Structure + next steps: `README.md`.
- Design ground truth: `design/design-system/readme.md` (tokens, components,
  voice — lowercase copy, ember accent ≤10% of any screen, no emoji, warm
  shadows only). Page mocks: `design/prototypes/*.dc.html` — match them
  pixel-perfectly, but don't copy their internal markup structure.
- Never hard-code colors/spacing — use the CSS tokens (`src/styles/tokens/`)
  or the Tailwind names mapped in `src/app/globals.css` (paper/ink/ember/…).
- All MDX rendering goes through `src/lib/mdx` — never a second pipeline;
  that invariant is what keeps admin preview identical to published pages.
- Auth: `src/proxy.ts` (Next 16 proxy, not `middleware.ts`) gates `/admin/*`;
  RLS is the real write barrier — never rely on the proxy alone.

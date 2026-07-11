# spec00 learnings — project setup

What I learned setting up the portfolio + CMS scaffold (2026-07-08). Written
so the next session (or agent) doesn't rediscover any of it.

## Next.js 16 is not the Next.js in most training data / tutorials

- **`middleware.ts` is gone — it's `src/proxy.ts` now.** Same API (`NextRequest`
  in, `NextResponse` out, `config.matcher`), exported as `proxy` instead of
  `middleware`. Most Supabase/Next auth tutorials still say middleware; the
  pattern transfers 1:1, only the filename/export change.
- **Next ships its own docs inside the package** at
  `node_modules/next/dist/docs/`. When Next behavior looks different from what
  you remember, grep there first — that's what the auto-generated
  `AGENTS.md` warning is about.
- create-next-app now generates `AGENTS.md` + `CLAUDE.md` stubs and defaults
  to Turbopack, Tailwind v4, ESLint 9 flat config (`eslint.config.mjs` with
  `defineConfig`/`globalIgnores`).
- `@vercel/og` is **not a dependency you install** anymore — `ImageResponse`
  is built into Next as `next/og`. The spec listed it; skip the package.

## Scaffolding mechanics

- `create-next-app` refuses a directory containing unexpected files (our
  `spec/` + zip). Workaround: scaffold into a temp dir with `--disable-git`,
  then `mv` everything (dotfiles included) into the real root and `git init`
  there.
- The default `.gitignore` has `.env*`, which silently ignores `.env.example`
  too. Add `!.env.example` or your env template never gets committed.

## Tailwind v4 + a token-based design system

- There is **no `tailwind.config.ts`** in v4. Tokens are wired in CSS:
  `@import` the token files, then map them in an `@theme inline` block in
  `globals.css` (`--color-paper: var(--bg)` → gives you `bg-paper`,
  `text-ink`, `font-serif`, `shadow-e1`…). Semantic names in one place,
  light/dark switching stays in the CSS custom properties layer.
- Arbitrary token values work as `tracking-(--tracking-meta)` /
  `max-w-(--content-max)` — no need to map every scalar into `@theme`.

## Fonts

- Design handoff ships a Google Fonts `@import` (render-blocking, FOUT).
  Replaced with `next/font/google` (self-hosted, zero CLS). Trick: keep the
  design system's `--serif/--sans/--mono/--script` token names but redefine
  them in `globals.css` from the `next/font` variables — component CSS from
  the design system keeps working untouched.
- Fraunces needs `axes: ["opsz"]` (variable optical size); Sacramento is
  single-weight (`weight: "400"` required). Inter's 450 body weight works
  because next/font loads the variable font by default.

## MDX pipeline

- `next-mdx-remote@6` has a proper RSC entry: `compileMDX` from
  `next-mdx-remote/rsc`. The shared renderer lives in `src/lib/mdx` and is
  the **only** MDX entry point — that's the whole "preview == production"
  guarantee, so never add a second compile path.
- Syntax highlighting that follows light/dark **without recompiling**: shiki's
  `createCssVariablesTheme()` emits `var(--shiki-token-*)` instead of colors;
  map those vars onto the warm `--code-*` tokens in `globals.css`. One
  compile, both themes.
  - Gotcha: shiki's `ThemeRegistration` type doesn't satisfy
    rehype-pretty-code's `Theme` type (nominal mismatch, same runtime shape) —
    needs an `as unknown as` cast to pass `next build`'s type check.
- `rehype-mermaid` renders diagrams to static SVG at compile time via a real
  headless browser: requires a one-time `npx playwright install chromium` on
  whatever machine compiles posts. It only launches the browser when a
  ` ```mermaid ` block actually exists, so it's safe to leave in the plugin
  chain from day one.

## Supabase auth boundary

- Modern pattern is `@supabase/ssr` (not the deprecated auth-helpers): three
  pieces — browser client (`createBrowserClient`), server client
  (`createServerClient` + Next `cookies()`, now **async** — `await cookies()`),
  and a proxy-level `updateSession()` that refreshes tokens via the
  `getAll`/`setAll` cookie bridge.
- Supabase docs warning worth keeping: call `supabase.auth.getUser()`
  immediately after creating the client in the proxy — code in between can
  cause random logouts. And use `getUser()` (validates against the server),
  never `getSession()`, for the gate decision.
- Proxy matcher is `/admin/:path*` only — the public site never pays the
  auth round-trip. The proxy check is *optimistic*; RLS policies are the
  actual write barrier (spec's "security lives here" point).

## Design handoff

- Ground truth: `design/design-system/readme.md` (tokens copied verbatim into
  `src/styles/tokens/`). Prototypes for every page are in
  `design/prototypes/*.dc.html` — the handoff README says to match visual
  output pixel-perfectly but **not** copy prototype markup structure.
- Non-negotiables extracted from the system: ember accent ≤10% of any screen,
  all-lowercase UI copy, JetBrains Mono for every piece of metadata, warm
  shadows only (no grey), glass only on nav/palette/toasts, 3 motion
  durations (120/200/320ms) all behind `prefers-reduced-motion`.
- Theme switching is `data-theme` on `<html>` (tokens are written against
  `[data-theme="dark"]`), set by a tiny pre-paint inline script to avoid the
  flash — `suppressHydrationWarning` on `<html>` because the server can't
  know the client theme.

## State at end of setup

- `npm run build` ✓ (4 static routes + proxy), `npm run lint` ✓ clean.
- Git repo initialized, everything staged, **no commit made yet**.
- Nothing Supabase-side exists yet: no project, no `.env.local`, no schema.
  First dev task per spec: `supabase/migrations/0001_init.sql` with
  posts/media/tags + RLS, then the compiled-MDX cache column feeding
  reading-time/TOC/OG fields.

# siddhant · 27 — personal site + CMS

Portfolio as a content pipeline: one Next.js app serving the public site and
the CMS that feeds it. Spec: [`spec/spec00.md`](spec/spec00.md).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), TypeScript, Tailwind v4 |
| Backend | Supabase — Postgres, Auth, Storage, RLS |
| Content | MDX in Postgres → `next-mdx-remote` + remark/rehype (slug, autolink, pretty-code/Shiki, mermaid) |
| OG images | `next/og` (`ImageResponse`, built into Next) |
| Deploy | Vercel |

## Layout

```
src/
  app/
    (public)/        portfolio routes (home, writing, projects, …)
    (admin)/admin/   CMS — gated by src/proxy.ts + Supabase Auth + RLS
    globals.css      Tailwind + design tokens + shiki variable mapping
  proxy.ts           Next 16 proxy (ex-middleware): /admin/* auth boundary
  lib/
    supabase/        browser client · server client · session refresh
    mdx/             THE shared renderer — editor preview and published
                     pages both call renderMdx(), so preview == production
  components/mdx/    MDX component map (Figure, Callout, Metric, … TODO)
  styles/tokens/     ember/paper design tokens (copied from design system)
design/
  design-system/     full design-system handoff (readme.md = ground truth)
  prototypes/        HTML mocks for every page — build targets
supabase/
  migrations/        SQL schema + RLS (first dev task)
spec/                specs + learnings
```

## Getting started

```bash
cp .env.example .env.local   # fill in Supabase keys
npm run dev
```

Notes:
- Fonts (Fraunces, Inter, JetBrains Mono, Sacramento) load via `next/font` —
  no Google Fonts `@import`, no layout shift.
- Theme: `data-theme="light|dark"` on `<html>`, set pre-paint by an inline
  script; tokens are designed for both modes.
- Mermaid diagrams compile to static SVG at publish time; that needs a
  one-time `npx playwright install chromium` on the machine doing the compile.

## Next steps (in order)

1. `supabase/migrations/0001_init.sql` — posts/media/tags + RLS.
2. Auth: login form + Supabase email/password for the single owner account.
3. Build the public pages from `design/prototypes/*.dc.html`.
4. Admin editor with live preview through `lib/mdx`.
5. Compile-on-publish + `revalidateTag`, RSS + sitemap routes, OG route.

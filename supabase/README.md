# supabase/

Backend definition lives here, versioned with the app.

- `migrations/` — SQL migrations (schema + RLS policies). **The first dev task
  is the initial migration**: `posts`, `media`, `tags` (+ `post_tags`), with the
  compiled-MDX cache column and the fields that feed reading time, TOC, and OG
  images. RLS: public `select` on published rows only; all writes require the
  authenticated owner.
- Storage: one public `media` bucket (responsive/WebP renditions + LQIP
  captured on upload).

## Workflow

Either manage migrations through the Supabase dashboard SQL editor (copy the
file contents), or install the CLI for a proper local loop:

```bash
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push        # apply migrations/
```

Environment values go in `.env.local` (see `.env.example` at the repo root).

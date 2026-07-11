# security tests

these tests encode the site's security model so it can't silently regress.
run them with `npm run test:security` (or `npm test` for the whole suite).

the model (see `AGENTS.md`, `spec/spec00.md` §8.4, `supabase/migrations/0001_init.sql`):

- **RLS is the real barrier.** anon may read only `published` rows + public
  taxonomy, and may only INSERT into `subscribers`. the single `authenticated`
  account is the owner with full CRUD.
- **the proxy is UX only.** `src/proxy.ts` bounces unauthenticated visitors off
  `/admin/*`, but never gates the database.
- **defence in depth.** every admin server action re-checks the session via
  `ownerClient()` before touching Supabase.

## the four suites

| file | layer | needs a DB? |
|------|-------|-------------|
| `subscribe.test.ts` | the one public write validates + normalises email and fails closed | no (mocked) |
| `actions-auth.test.ts` | every admin mutation refuses without a session, never reaching the DB | no (mocked) |
| `proxy.test.ts` | the `/admin/*` auth gate redirects correctly, incl. the un-configured fallback | no (mocked) |
| `rls.test.ts` | the live RLS policies as seen by the public anon key | **yes** |

## the live RLS suite

`rls.test.ts` talks to the real Supabase project with the **anon key** — exactly
the surface an attacker holding the public key would have — and asserts the
policies hold. it needs `.env.local` (anon key required; service-role key
optional, used only to clean up the one probe subscriber it inserts).

- no `.env.local` → the suite skips entirely.
- env present but schema not migrated → each test skips with a note (run the
  migrations in `supabase/migrations/` first).

it is safe to run repeatedly: the only write it makes is a uniquely-named
`rls-test-*@example.com` subscriber that it deletes afterward.

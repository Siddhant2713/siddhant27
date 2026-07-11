# steps.md — remaining setup, step by step

Everything in the codebase is built (see `spec01_learning.md`). What's left is
**connecting the real backend and going live** — none of it touches app code.
Each step ends with a ✓ checkpoint so you know it worked before moving on.

Total time: ~25 minutes to a working local CMS, ~40 to a deployed site.

---

## step 0 · sanity check the repo (2 min)

```bash
cd ~/Desktop/siddhant27
npm install          # no-op if already installed
npm run build
```

**✓ checkpoint:** build ends with the route table — public pages marked `○ (Static)`
or `● (SSG)`, `/admin/*` marked `ƒ (Dynamic)`. If fonts fail to fetch, just re-run;
it's a transient Google Fonts hiccup.

You can also run `npm run dev` right now: the whole site renders with designed
empty states and `/admin` shows a "supabase isn't configured" notice. That's the
expected zero-config behavior, not a bug.

---

## step 1 · create the Supabase project (5 min)

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → **New project**.
2. Name it (e.g. `siddhant27`), pick the region closest to your visitors
   (`ap-south-1` / Mumbai if the audience is you + India, `us-east-1` if global),
   set a strong database password (save it — you rarely need it again, but you do
   for CLI access).
3. Wait for provisioning (~2 min).

**✓ checkpoint:** the project dashboard loads and shows "Welcome to your new project".

---

## step 2 · run the schema migration (3 min)

Easiest path — the SQL editor (no CLI needed):

1. Dashboard → **SQL Editor** → **New query**.
2. Copy the entire contents of `supabase/migrations/0001_init.sql` and paste it in.
3. **Run**.

<details>
<summary>alternative: supabase CLI (if you prefer migrations tracked properly)</summary>

```bash
npm i -g supabase
supabase login
supabase link --project-ref <your-project-ref>   # ref is in the dashboard URL
supabase db push
```
</details>

**✓ checkpoint:** in **Table Editor** you should see `posts`, `projects`,
`milestones`, `tags`, `categories`, `post_tags`, `subscribers`, and the four
singletons (`about_page`, `now_page`, `uses_page`, `site_settings`) — the
singletons each already contain **one seeded row**. In **Storage** you should see
three buckets: `covers`, `gallery`, `media`.

---

## step 3 · create the owner account (2 min)

You are the only user this site will ever have.

1. Dashboard → **Authentication** → **Users** → **Add user** → *Create new user*.
2. Enter your email + a strong password.
3. Tick **Auto confirm user** (otherwise it waits for an email verification that
   will never arrive locally).

**✓ checkpoint:** the user appears in the list with a green "Confirmed" state.

> Why this works with no roles/claims: RLS policies grant full CRUD to any
> `authenticated` session — and this is the only account that exists. Don't add
> other users to this project.

---

## step 4 · wire up `.env.local` (2 min)

1. Dashboard → **Project Settings** → **API**. You need two values:
   - **Project URL**
   - **anon / public key**
2. In the repo:

```bash
cp .env.example .env.local
```

3. Fill it in:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
SUPABASE_SERVICE_ROLE_KEY=            # leave empty for now — nothing uses it yet
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=         # leave empty until you have a domain
```

**✓ checkpoint:** `.env.local` exists and is git-ignored (`git status` must NOT
show it).

---

## step 5 · first login (2 min)

```bash
npm run dev
```

1. Open [http://localhost:3000/admin](http://localhost:3000/admin) — you get
   redirected to the login card (no more "not configured" warning).
2. Sign in with the step-3 email + password.

**✓ checkpoint:** the admin dashboard loads — sidebar with the `27.` tile,
"morning/afternoon/evening, siddhant." greeting, stat cards showing zeros, and
"no drafts — clean desk."

If login bounces with "that didn't match": re-check the password, and confirm the
user shows **Confirmed** in the dashboard (step 3.3).

---

## step 6 · fill in site settings (5 min)

`/admin/settings` — this is what replaces every placeholder from the design mock
(spec §0.2: *nothing in the mock is committed copy*).

Work top to bottom, one save per card:

1. **site** — site name, hero headline (tagline), description, status line
   (`builder · new delhi` style), currently-line, contact email, socials, resume
   url, default theme. → *save site settings*
2. **about page** — your story in MDX, pull quote, interests, experience /
   education / values (JSON — the field hint shows the exact shape and it
   refuses to save invalid JSON). → *save about*
3. **now page** — add blocks (`building`, `learning`, `reading`, `focus`,
   `goals`) with the structured editor; location. Saving stamps `last_updated`
   automatically. → *save now page*
4. **uses page** — groups JSON (hint shows the shape). → *save uses*

**✓ checkpoint:** open `/`, `/about`, `/now`, `/uses`, `/contact` in another tab —
your real content renders. (In dev there's no ISR delay; every save revalidates.)

---

## step 7 · the five-minute-post test (5 min ⏱ — this is the spec's core metric)

Start a timer.

1. `/admin/posts` → **+ new post**.
2. Type a title (slug autogenerates), pick a type, write a ≥50-char description.
3. Write the body in MDX. Try the custom blocks to see the preview parity:

   ````mdx
   ## the setup

   plain paragraph with **bold** and `inline code`.

   <Metric value="first post · shipped" />

   <Callout type="note" title="note">
   this callout renders identically here and on the live page.
   </Callout>

   ```ts
   const hello = "world";
   ```
   ````

4. Watch the right pane — it renders through the *same* pipeline as the public
   page. Notice the autosave dot flip unsaved → saving… → saved as you type.
5. Add a tag inline (`+ add tag` — it's created on the fly), tick "feature on
   home" if you like.
6. Hit **publish**.

**✓ checkpoint (all of these, still under 5 minutes):**
- toast: `published. "<slug>" is live.`
- `/writing` lists the post under its year; `/writing/<slug>` renders with
  reading time, TOC (if you used `##` headings), warm code block with copy button
- the post appears in `/rss.xml`
- `view live` button appears in the editor's action bar

---

## step 8 · project + milestone + media (5 min)

1. `/admin/projects` → **+ new project** — title, summary, status, tech stack
   (comma separated), metric pills (`|` separated), MDX case study using the H2
   section order the field hints (problem → approach → … → future scope).
   Publish. **✓** `/projects` shows the card; the detail page has the left TOC.
2. `/admin/milestones` → **+ new milestone** — date, title, category. Save.
   **✓** `/timeline` shows it on the ember rail.
3. `/admin/media` — drag an image in. **✓** tile appears; **copy url** puts a
   public URL on your clipboard — paste it into a post's `cover image url` or a
   `<Figure src="…" alt="…" caption="…" />`.

---

## step 9 · optional extras

- **mermaid diagrams** (only needed the first time you publish a post containing
  a ` ```mermaid ` fence):
  ```bash
  npm i playwright && npx playwright install chromium
  ```
- **analytics**: create a site on plausible.io, then set
  `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com`.

---

## step 10 · deploy to Vercel (10 min)

1. Push the repo to GitHub (private is fine).
2. [vercel.com/new](https://vercel.com/new) → import the repo. Framework is
   auto-detected (Next.js); no build settings to change.
3. Add the environment variables from `.env.local` — but set
   `NEXT_PUBLIC_SITE_URL=https://<your-domain>` (this feeds canonical URLs, OG
   images, RSS, sitemap).
4. Deploy.
5. Buy/attach the domain (Vercel → Project → Settings → Domains). Update
   `NEXT_PUBLIC_SITE_URL` if it changed, and redeploy.

**✓ checkpoint:**
- the live site renders your content
- `https://<domain>/og?title=hello` returns the branded 1200×630 card **with
  Fraunces + Sacramento** (font fetch works in prod)
- `robots.txt` disallows `/admin`; paste a post URL into a social-card debugger
  and the OG image + title show up
- publish an edit from `/admin` on the live site → the public page updates
  within seconds (on-demand revalidation), no redeploy

---

## troubleshooting

| symptom | cause → fix |
|---|---|
| `/admin` → "supabase isn't configured" | `.env.local` missing/typo'd, or dev server not restarted after editing it (env is read at boot) |
| login: "that didn't match" | wrong password, or user not confirmed (step 3.3) |
| content saves in admin but public page is empty | the row isn't `published` — drafts are invisible to the anon client by design (RLS) |
| images 404 on public pages | file uploaded to a non-public path, or the URL isn't the **public** URL from *copy url* |
| `next/font` fetch error during build | transient — re-run the build |
| mermaid post fails to publish | playwright not installed (step 9) |
| build works, page shows stale data locally in `next start` | that's ISR doing its job — 5-min revalidate, or publish from admin to revalidate now |

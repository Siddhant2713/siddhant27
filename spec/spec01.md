# PRD — siddhant`27.` Personal Site + Integrated CMS

**Document type:** Master product & technical specification (single source of truth)
**Status:** v1 spec · design handoff in progress
**Owner:** Siddhant ("Maverik", 27)
**Related docs:** `design-system.html` (living component/token reference) · `design-direction.md` (page-by-page design brief) · `design-qa-report.md` (v1 design gap report)

---

## 0 · Read me first

### 0.1 What this is
The complete, explicit specification for the personal site and its integrated CMS — product goals, architecture, content model, design system, every feature (public + admin), and non-functional requirements. Build against this; where it references a design detail, `design-system.html` is the pixel-exact source and `design-direction.md` is the page-layout source.

### 0.2 ⚠️ Placeholder-data notice (read this)
> **Every piece of content in the current design handoff is PLACEHOLDER.** Project names (SocraticAI, Vortex, AyurGuide…), blog titles, dates, reading times, copy, avatars, cover images, timeline entries, "now" text, and social links are stand-ins used only to make the layouts render realistically. **None of it is final.** All content will be replaced with real data as it is authored and populated through the CMS. The design's job is to define *structure, hierarchy, and styling*; the CMS's job is to hold the *real content*. Nothing in the mock should be treated as committed copy or a committed content list. This caveat is repeated in §3 (content model) and §9 (population plan).

### 0.3 One-line product statement
A fast, warm, content-first personal site that doubles as a long-lived publishing platform — public site + private on-brand admin — where Siddhant continuously ships projects, writing, and milestones without touching app code.

---

## 1 · Vision, goals, non-goals

### 1.1 Vision
Siddhant's digital home for 5+ years: a living portfolio and writing platform, not a static résumé. Two surfaces — a **public site** that renders published content automatically, and a **private admin** to author it.

### 1.2 Goals
- Showcase work professionally and build long-term SEO presence.
- Make publishing frictionless (< 5 min to post) so writing actually happens.
- Own the content and the stack (self-hosted data, custom admin) — real engineering depth, not a template.
- Stay fast, accessible, and beautiful in both light and dark for years.

### 1.3 Success metrics
- Public v1 live within the phased plan (see §10); a link Siddhant would send a recruiter.
- Publish-a-post flow ≤ 5 minutes, no code.
- Lighthouse ≥ 95 performance, 100 SEO & accessibility on content pages.
- Every page statically generated / ISR with correct metadata, OG, and JSON-LD.

### 1.4 Non-goals (v1)
Comments, user accounts, reactions, bookmarks, courses, podcast, guestbook, multi-author workflows, scheduled publishing, version-history UI (git/Supabase history covers it), custom-built analytics, custom media crop/compress UI. These live in "Later" and require evidence of need.

---

## 2 · Architecture & tech stack (decided)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js (App Router)** + **ISR** | SSG/ISR for public pages; best SEO/image story |
| Data / auth / storage | **Supabase** — Postgres, Auth, Storage, **RLS** | single owner; RLS enforces public-read / admin-write |
| Content rendering | **`next-mdx-remote`** + remark/rehype chain | MDX body for posts & projects |
| Admin | **Custom, on-brand, at `/admin`** — same Next.js app | not a separate deploy |
| Hosting | **Vercel** | on-demand revalidation on publish |
| Analytics | **Plausible or Vercel Analytics** | embedded, never built |

**Key architectural decisions**
- The **admin lives as a route group inside the same Next.js app** (`/admin`), not a separate service. This lets the **split-pane editor preview share the *identical* MDX renderer** used by the public post route — what you see in the editor is exactly what ships.
- **Public read is static (ISR)**; content mutations happen in `/admin` (authenticated) and trigger **on-demand revalidation** of affected routes on publish.
- **RLS is the security boundary:** anonymous role reads only `published` rows; the authenticated owner has full CRUD.

**Route map**

```
Public
  /                     home
  /about                about (singleton)
  /projects             projects list
  /projects/[slug]      project detail
  /writing              writing list (index)
  /writing/[slug]       post detail
  /timeline             timeline
  /now                  now (singleton)
  /uses                 uses (singleton)
  /contact              contact
  /rss.xml              feed
  /sitemap.xml          sitemap
  /404                  not found
  (⌘K palette = global overlay, all routes)

Admin  (auth-gated, noindex)
  /admin/login
  /admin                dashboard
  /admin/posts          list · /admin/posts/[id] editor
  /admin/projects       list · /admin/projects/[id] editor
  /admin/milestones     list · /admin/milestones/[id] editor
  /admin/media          media library
  /admin/taxonomy       tags & categories
  /admin/settings       site settings
```

---

## 3 · Content model (Supabase schema)

> All example values below are **placeholder** (see §0.2). Types are Postgres; `mdx` = text column holding MDX. `published` gates public visibility via RLS.

### 3.1 `projects`
| Field | Type | Req | Notes |
|---|---|---|---|
| id | uuid pk | ✓ | |
| title | text | ✓ | |
| slug | text unique | ✓ | url key |
| summary | text | ✓ | one-liner for cards |
| body | mdx | – | case study; H2 sections: problem → approach → architecture → key features → challenges → learnings → future scope |
| cover_image | text (storage url) | – | 16:10; fallback = warm gradient + `27.` mark |
| gallery | text[] | – | screens |
| tech_stack | text[] | – | rendered as tags |
| repo_url | text | – | |
| demo_url | text | – | |
| role | text | – | e.g. "solo build" |
| status | enum(`shipped`,`wip`,`archived`) | ✓ | drives status dot |
| featured | bool | ✓ default false | pins to home + top of list |
| started_at | date | – | |
| shipped_at | date | – | |
| seo_title / seo_description / og_image / canonical_url | text | – | per-page SEO overrides |
| published | bool | ✓ default false | RLS gate |
| created_at / updated_at | timestamptz | ✓ | |

### 3.2 `posts`
| Field | Type | Req | Notes |
|---|---|---|---|
| id | uuid pk | ✓ | |
| title | text | ✓ | |
| slug | text unique | ✓ | |
| description | text | ✓ | list + meta description |
| type | enum(`article`,`research-note`,`experiment`,`til`) | ✓ | drives type badge |
| body | mdx | ✓ | full article |
| cover_image | text | – | |
| category_id | uuid fk → categories | – | |
| reading_time | int (derived) | – | computed from body |
| featured | bool | ✓ default false | |
| published | bool | ✓ default false | RLS gate |
| published_at | date | – | shown in mono meta |
| updated_at | timestamptz | ✓ | |

`post_tags` join table: `post_id` × `tag_id`.

### 3.3 `milestones`
| Field | Type | Req | Notes |
|---|---|---|---|
| id | uuid pk | ✓ | |
| date | date | ✓ | reverse-chron sort |
| title | text | ✓ | |
| description | text | – | one line |
| category | enum(`education`,`project`,`hackathon`,`achievement`,`certification`) | ✓ | filter + node style |
| link_url | text | – | |
| image | text | – | optional thumb |
| published | bool | ✓ default true | |

### 3.4 Taxonomy
`categories`: id · name · slug · color (ember-family). `tags`: id · name · slug.

### 3.5 Singletons (one row / config each)
- **about:** body (mdx) · pull_quote · experience (jsonb: [{range, role, note}]) · education (jsonb) · interests (text) · values (jsonb) · resume_url
- **now:** blocks (jsonb: building/learning/reading/focus/goals) · last_updated
- **uses:** groups (jsonb: [{group, items:[{name, note}]}])
- **site_settings:** site_name · description · socials (jsonb) · nav (jsonb) · footer (jsonb) · resume_url · default_theme

### 3.6 Storage buckets
`covers`, `gallery`, `media` — **public read, owner write**. Images optimized via `next/image` + Supabase transform; no hand-built crop UI.

---

## 4 · Design system (spec — source of truth = `design-system.html`)

### 4.1 Aesthetic
Warm, Claude-*inspired* not a clone: paper & charcoal, **burnt-ochre ember** accent, **Fraunces** display with personality, content-first, casual-but-credible, **light + dark equal**, **subtle** motion, glass only on nav/⌘K/toasts/hover-lift, ember ≤ ~10% of any screen.

### 4.2 Logo
Handwritten **`siddhant`** (Sacramento) + two-tone **`27.`** — **2 ember** (the S-spine / personal glyph), **7 ink**, **dot ember**. Header = lockup; **favicon/avatar = the `27.` tile** (charcoal tile, ember 2, cream 7). Never recolor the name, swap the hand, stretch, or add effects.

### 4.3 Color tokens
| Token | Light | Dark |
|---|---|---|
| bg | #FAF8F3 | #201E1B |
| surface | #F2EFE7 | #2A2724 |
| surface-raised | #FFFFFF | #322E2A |
| border | #E5DFD1 | #3A362F |
| border-strong | #D6CEBC | #4A453C |
| text | #23201B | #EDE8DE |
| text-secondary | #5C564B | #B8B1A3 |
| text-muted | #8A8375 | #8A8375 |
| accent | #BC6817 | #E4913F |
| accent-strong (links) | #9C550F | #EDA85E |
| accent-soft | #F3E6CF | #3A2E1E |
| on-accent | #FFFCF6 | #201E1B |
| success / warning / danger | #4F7A3A / #B5791D / #B4402E | #7FA867 / #D6A24E / #D97563 |

### 4.4 Typography
Fraunces (display) · Inter (body/ui) · JetBrains Mono (all metadata + code) · Sacramento (**logo only**). Scale: display 3.5 / h1 2.5 / h2 1.875 / h3 1.375 / body-lg 1.125 / body 1 / small .875 / meta .8125 (rem). Reading measure **68ch**.

### 4.5 Space / shape / depth / motion
4px base spacing; **section rhythm 96px desktop / 56px mobile**. Radius sm6/md10/lg16/full. Elevation e1/e2/e3 (warm shadows). Glass = blur(16px) saturate(140%) + hairline border. Motion fast120/base200/slow320, ease-out; respect `prefers-reduced-motion`.

### 4.6 Signature motif
Every content section opens with an **eyebrow**: mono uppercase micro-label + **7px ember dot with accent-soft halo**. Reused as timeline node dots. (Note: currently missing in the design handoff — see `design-qa-report.md` §2.2.)

### 4.7 Component inventory
Buttons (primary/secondary/ghost/danger/icon), links (inline reveal-underline + arrow-nudge), tags/pills (+ filter variant), badges (draft/published/type), status dots, cards (project/post-row/milestone), glass nav, ⌘K palette, code block (warm syntax + copy), TOC (sticky, ember active), reading-progress bar, blockquote (Fraunces + ember rule), forms (input/textarea/select/checkbox/radio/toggle/date, ember focus ring), toasts (glass, colored left border), states (skeleton/empty/error).

---

## 5 · Public site — feature & page spec

### 5.1 Global chrome
- **Header (glass, sticky):** logo lockup left · nav `home · projects · writing · timeline · about` · ⌘K + theme toggle right. Reading-progress bar under header on article pages. Mobile: links collapse into a glass sheet behind a menu button.
- **Footer:** four groups (*writing · projects · rss* / *now · uses · about* / *github · linkedin · x* / *email · resume*) · slim newsletter strip · mono © line with ember dot.

### 5.2 Pages
Full layouts in `design-direction.md` §2. Summary of required sections:

| Page | Required elements |
|---|---|
| **Home** | hero (Fraunces display + first-person intro **with inline ember links** + mono status line) · featured projects · latest writing (dated rows) · now snapshot · contact strip |
| **About** | story + Fraunces pull-quote · current focus · experience list (mono) · education · interests · values · resume download |
| **Projects** | filter bar (tag chips + sort recent/featured) · project grid (2-col ≥ md) |
| **Project detail** | cover · title · mono meta (year·status·role) · repo/demo buttons · MDX body (7 case-study sections) · gallery · tech stack · sticky TOC · related projects |
| **Writing** | type filter · pinned/featured · **dated index grouped by year** (mono date · title · type badge) · RSS link |
| **Post detail** | cover · title · mono meta (published·updated·reading time·tags) · reading-progress · sticky TOC · 68ch body · warm code blocks + copy · blockquote · footnotes/refs · share row · related posts · newsletter CTA |
| **Timeline** | category filter · reverse-chron vertical timeline w/ ember node dots |
| **Now** | mono last-updated · building/learning/reading/focus/goals blocks (sparse) |
| **Uses** | grouped lists, mono tool names (hardware/editor/AI/productivity) |
| **Contact** | warm invite · email + copy button · socials · resume · ≤ 1 message field |
| **⌘K** | global glass palette: fuzzy search input · grouped results (jump-to / recent) · keyboard-first · ember active row |
| **404** | on-brand · `27.` tile or Fraunces line · home link · ⌘K hint |

### 5.3 Public features (explicit)
Global search via **⌘K** (fuzzy across projects/posts/pages); **RSS** feed; **dark/light toggle** (persisted; first-visit follows OS); **reading-progress bar**; **table of contents** (sticky, scroll-tracked); **syntax highlighting** (warm theme) + **copy-code**; **share** (copy-link + socials); **related content**; **reading-time** (derived); **newsletter** capture (footer + post); **sitemap/robots/JSON-LD/OG** per page; **skeleton/empty/error** states on every collection; **responsive** down to 390px; **AA accessibility** with full keyboard nav.

---

## 6 · Admin / CMS — feature & page spec

Same design system, quieter application (more surface, less ember, mono meta, calm dense forms). Auth-gated, single owner, `noindex`. **Shell:** fixed left sidebar (`27.` tile + nav: Dashboard · Posts · Projects · Milestones · Media · Taxonomy · Settings) + slim top bar (title + `+ new` + theme toggle) + content area; sidebar → icon rail < lg, drawer < md.

| Screen | Spec |
|---|---|
| **Login** | centered glass card · logo · email+password (or magic link) · ember primary · error state |
| **Dashboard** | stat cards (totals, drafts vs published, published-this-month, mono numerals) · recent activity (status badges, deep-link) · quick actions · embedded analytics card (external) |
| **Content list** (per type) | table: title · status pill · type/tags · updated (mono) · row actions (edit/preview/duplicate/delete) · search + status filter + `+ new` · bulk select · empty + skeleton |
| **Editor** | **two-pane**: MDX body left, metadata drawer right (status, type, tags/category create-inline, SEO, dates, featured, project/milestone-specific fields) · sticky action bar (Save draft / **Publish** / **Preview**) · **autosave** · unsaved indicator. Post editor = reference; Project/Milestone reuse shell. |
| **Media library** | thumbnail grid · folder/prefix filter · drag-drop upload w/ progress · search · replace · delete-confirm · copy-URL |
| **Taxonomy** | list: name · color swatch · usage count · edit/merge/delete · inline create |
| **Settings** | grouped forms: site name/description · socials · nav · footer · resume · default theme · one Save per group + toast |

### 6.1 Admin features (explicit)
Create/edit/delete/duplicate; **draft ↔ publish** with RLS gating; **split-pane live preview using the shared public MDX renderer**; **autosave** to draft; **on-demand revalidation** of affected public routes on publish; **media upload** to Supabase Storage; **inline taxonomy** creation; **SEO fields** per item; **protected routes** (middleware + RLS); success/error **toasts**.

---

## 7 · MDX content pipeline

- **Renderer:** `next-mdx-remote` (RSC). **One renderer module** imported by both `/writing/[slug]` (public) and the admin editor preview (split-pane) — guarantees parity.
- **remark:** `remark-gfm`, reading-time.
- **rehype:** `rehype-slug`, `rehype-autolink-headings`, warm syntax highlighting (Shiki/`rehype-pretty-code` with the system's `--code-*` palette), copy-button injection.
- **Custom MDX components** (per `DESIGN_UPGRADES.md`): **`DiagramBlock`**, **`Figure`** (image + caption), **`Callout`** (info/warn/note, ember-tinted), **`CodeBlock`** (lang label + copy). Authors use these inline in post/project bodies.

---

## 8 · Non-functional requirements

### 8.1 Performance
ISR with on-demand revalidation; `next/image` for all imagery; code-splitting; Lighthouse ≥ 95 perf on content pages; no layout shift; fonts `display=swap` with system fallbacks.

### 8.2 SEO
Per-page metadata (title/description/canonical); OG + Twitter cards from a shared warm template (signature + title); `sitemap.xml`, `robots.txt`; JSON-LD (Person, WebSite, Article, CreativeWork); RSS. Admin routes `noindex`.

### 8.3 Accessibility (AA, both modes)
Links use `accent-strong` (AA on paper); visible 2px ember focus-visible ring on all interactive elements; full keyboard nav incl. ⌘K + skip-link; semantic landmarks/headings; enforced alt text on upload; `prefers-reduced-motion` collapses transforms; touch targets ≥ 44px.

### 8.4 Security
Supabase **RLS**: anon reads `published=true` only; authenticated owner full CRUD. `/admin` protected by middleware + session. Storage buckets: public read, owner write. Secrets in env (never client-exposed); service role server-only.

### 8.5 Analytics
Plausible or Vercel Analytics embedded; a single dashboard snapshot card in admin links out. No custom analytics store.

### 8.6 Responsive
Mobile-first, single column by default; grids 2-col ≥ md; TOC & admin sidebar collapse < lg; header → glass sheet < md; measure never exceeds 68ch. **390px artboards required for every page** (currently missing — see QA report).

---

## 9 · Placeholder data & content-population plan

> **Restating §0.2:** the design handoff is populated entirely with placeholder content to exercise the layouts. It is **not** the real content and must not be treated as committed.

**What is placeholder right now:** all project entries and their copy; all blog titles/bodies/dates/reading-times/type-tags; all timeline milestones; the "now" and "uses" text; the about story; avatar and cover images; social handles; the "New Delhi / builder" status line.

**How real content replaces it:**
1. Schema (§3) is created in Supabase; RLS + storage buckets configured.
2. Admin (§6) is built; Siddhant authors **real** projects, posts, and milestones through it — placeholder rows are never migrated, they simply don't exist in the real DB.
3. Singletons (about/now/uses/settings) are filled with real content.
4. Real cover/gallery images are uploaded to Storage; the gradient-`27.` fallback covers anything without an image.
5. On publish, ISR revalidates and the public site renders real data automatically.

**Design implication:** components must degrade gracefully — long/short titles, missing covers, empty sections, zero-item collections (empty states), and variable tag counts must all look intentional. Do not hard-code any placeholder value into a component.

---

## 10 · Build roadmap

| Phase | Deliverable | Definition of done |
|---|---|---|
| **0 · Foundation** | Next.js app, tokens/components from `design-system.html`, Supabase project + schema + RLS, MDX renderer, one content type wired end-to-end, deploy to real domain | "hello world" live on the domain; one real post renders from the DB |
| **1 · Public MVP** | Home, About, Projects (list+detail), Writing (list+post), SEO/RSS, dark mode, ⌘K, responsive | site is public and link-to-a-recruiter ready with real seed content |
| **2 · Admin** | Auth, shell, dashboard, content lists, editor (split-pane preview + autosave), media, taxonomy, settings | publish a post in < 5 min without touching code |
| **3 · Enhancements** | Timeline, Now, Uses, Contact, 404, reading-progress/TOC polish, empty/error everywhere, motion | full public surface complete in both modes |
| **4 · Growth (evidence-led)** | analytics, newsletter, and any "Later" item usage justifies | — |

---

## 11 · Open decisions / risks
1. **Domain + name** — not registered yet; needed for OG/canonical/wordmark finalization.
2. **Real signature** — header uses *font* Sacramento; optional upgrade to a vectorized real signature (zero layout change).
3. **Auth method** — email+password vs magic link (single owner).
4. **Newsletter provider** — deferred to Phase 4 (Buttondew/Resend/etc.).
5. **Design-handoff gaps** — admin, mobile, ⌘K, 404, eyebrow motif, 96px rhythm all outstanding per `design-qa-report.md`; must be closed before Phase 2/3 build.

---

## 12 · v1 "done" checklist

- [ ] Schema + RLS + storage live in Supabase
- [ ] Tokens/components ported from `design-system.html`; eyebrow motif applied; 96px desktop rhythm
- [ ] All public pages built, **both light and dark**, **responsive to 390px**
- [ ] ⌘K palette + 404 designed and wired
- [ ] MDX renderer shared between public post route and admin preview
- [ ] Admin suite: login, dashboard, lists, editor (autosave + preview), media, taxonomy, settings
- [ ] Draft→publish→on-demand revalidation working
- [ ] SEO (metadata/OG/sitemap/robots/JSON-LD) + RSS
- [ ] Accessibility pass (AA, keyboard, focus rings, reduced-motion)
- [ ] Favicon (`27.` tile), analytics embedded
- [ ] **Placeholder content fully replaced by real content authored in the CMS**
- [ ] Domain live on Vercel 
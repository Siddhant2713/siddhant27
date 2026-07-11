# data.md — retrieval guide for Claude-in-Browser

**Purpose.** You (Claude, driving the Chrome browser) will visit Siddhant's
social profiles, gather everything relevant for his portfolio, and write the
results into a new file **`real_data.md`** in this repo root. A separate Claude
session will then turn `real_data.md` into SQL `INSERT` statements that seed the
site's database. So: **this file = instructions; `real_data.md` = your output.**

Your output is only useful if it maps cleanly onto the site's database. §5 below
is the exact shape `real_data.md` must take — treat it as a fill-in-the-blanks
template, one block per database table. If you can't find a value, write
`UNKNOWN` rather than inventing one. **Never guess or fabricate** dates, metrics,
links, or employers — a blank is fine, a wrong fact is not.

---

## 1. The accounts (start here)

| platform | url | priority | why |
|----------|-----|----------|-----|
| GitHub   | `https://github.com/Siddhant2713` | **PRIMARY** | repos → projects, OS contributions → milestones, bio/links → socials |
| LinkedIn | `FILL IN — e.g. https://www.linkedin.com/in/…` | secondary | experience, education, certifications |
| X / Twitter | `FILL IN — e.g. https://x.com/…` | secondary | handle for socials link; maybe a tagline/voice cue |

> **If the LinkedIn / X URLs above are blank:** open the GitHub profile first
> (step 2). GitHub profiles list linked social accounts in the left sidebar and
> sometimes in the README — read those links and use them to fill in LinkedIn/X.
> If still not found, mark them `UNKNOWN` in the socials block and move on. Do
> **not** guess a handle or search the open web for "Siddhant" — only follow
> links that provably belong to this person (linked from his own GitHub).

**Note on private data:** you're driving Siddhant's own logged-in browser, so you
may see private repos, draft content, or a logged-in LinkedIn view. Only collect
information he would put on a public portfolio. Skip anything private/sensitive
(private repo internals, email threads, DMs, contact info of other people).

---

## 2. GitHub — the main event

Work through these in order. Capture as you go; don't rely on memory.

### 2a. Profile page — `https://github.com/Siddhant2713`
Read and record:
- **Display name**, **bio/headline**, **location**, **company**, **personal
  website** link, **pronouns** if shown.
- **Linked social accounts** (sidebar): grab every URL — LinkedIn, X, personal
  site, email if public. These feed the `socials` block.
- **Followers / following counts** (context only, not published).
- **The profile README** (the card shown above the pinned repos, if he has a
  `Siddhant2713/Siddhant2713` repo). This is often the richest self-written
  summary — copy its text; it may seed the About page story and tagline.
- **Pinned repositories** — note which 6 he chose to pin. Pinned = he considers
  them his best work → mark these `featured = true` in the projects block.
- **Contribution graph / "X contributions in the last year"** — record the
  number and the years active (context for the timeline).
- **Organizations** he belongs to (avatars in sidebar) — visit each; org repos
  he contributed to are strong OS-contribution signals.

### 2b. All repositories — `https://github.com/Siddhant2713?tab=repositories`
Set the filter to **Sources** (exclude forks unless a fork has meaningful work).
For **each non-trivial repo** (skip empty/throwaway/tutorial-clone repos), open
it and record → this becomes one **project** row:

- **name** and the repo URL → `title` (humanize the slug: `my-rag-app` →
  "my rag app", keep it lowercase per the site's voice, see §4) and `repo_url`.
- **description** (the About blurb under the repo name) → `summary`.
- **README** — read it fully. Pull out:
  - what it does, in 1–3 plain sentences → refine `summary` / seed `body`.
  - **tech stack** — languages + frameworks + notable libs → `tech_stack[]`.
  - any **live demo / deployed URL** (badges, "Demo", "Live" links) → `demo_url`.
  - any **metric / proof point** stated ("runs 100% offline", "gemma-2b · Q4",
    "10k downloads", "sub-100ms") → `metric` (one short pill-sized phrase).
  - his **role** if it's a team project ("led backend", "solo") → `role`.
- **Languages bar** (top of repo) → confirm/extend `tech_stack[]`.
- **Topics/tags** (below description) → seed `tags[]`.
- **Created date** and **last-updated / last-commit date** → `started_at` and
  `shipped_at` (use `YYYY-MM-DD`; if only month/year is visible, use the 1st).
- **Status inference** → `status`:
  - actively committed + has releases/demo → `shipped`
  - recent commits, README says WIP / no release → `wip`
  - stale > ~1 yr and clearly abandoned → `archived`
- **Stars / forks** — record counts (context; a high-star repo → also consider a
  milestone "achievement").
- **Releases** tab — if tagged releases exist, note the latest version + date.

> Aim for quality over quantity. 6–12 real projects beat 40 stubs. If he has
> many repos, prioritize: pinned first, then most-starred, then most-recently
> active, then anything with a demo URL.

### 2c. Open-source contributions (this matters most to him)
He specifically values his OS contributions. Capture these as **milestones**
(category `project` or `achievement`) and mention them in the About story.

- **Merged PRs to other people's repos.** Go to:
  `https://github.com/pulls?q=is:pr+author:Siddhant2713+is:merged`
  (must be logged in). For each notable merged PR into a repo he doesn't own:
  record repo name, PR title, merge date, and the repo's significance (stars /
  well-known project). → milestone: title "contributed to <repo>", date = merge
  date, link = PR url, category `project`.
- **Contribution activity** on the profile ("Contributed to X repositories")
  and the "Contribution activity" timeline lower on the profile — expand months
  to see which external repos he opened PRs/issues on.
- **Organizations** (from 2a) — visit org pages, note repos he committed to.

### 2d. Gists — `https://github.com/Siddhant2713?tab=gists`
Skim for anything substantial (a well-known snippet/tool). Usually low value;
only record if genuinely notable.

---

## 3. LinkedIn — secondary (experience, education, certs)

Open the profile (URL from §1). It's lightly used, so just harvest whatever
structured career data exists — this fills the About page and timeline that
GitHub can't. Scroll the whole profile; LinkedIn lazy-loads sections.

Record:
- **Headline / About section** → refine the About story + `tagline`.
- **Experience** → each role → About `experience[]` = `{range, role, note}`
  (range like "2023 — now", role like "swe intern · acme", note = 1 line).
  Also → milestones (category `project` or `achievement`) for standout roles.
- **Education** → About `education[]` = `{range, school, note}`; also a milestone
  each (category `education`).
- **Licenses & certifications** → milestones (category `certification`), with
  issuer, date, and credential URL if shown → `link_url`.
- **Honors & awards / achievements** → milestones (category `achievement`).
- **Projects / volunteering** sections → cross-check against GitHub projects;
  add anything new.
- **Location** and current title → confirm `status_line` (e.g. "builder · new
  delhi") and `location` for the Now page.

If a section is empty or the profile is sparse, that's fine — record what's there
and move on. Don't spend long here.

---

## 4. X / Twitter — secondary (handle + voice)

Open the profile (URL from §1). Mostly you just need:
- the **handle** → `socials.x`.
- the **bio** → maybe a phrase for `tagline` / `now_line`.
- **pinned tweet** — if it announces a project/launch, cross-reference a project
  or milestone.

Don't scrape the timeline. Handle + bio is enough.

---

## 5. Output format — write this into `real_data.md`

Create `real_data.md` in the repo root with the sections below, **in this
order**. Keep the site's voice: **all lowercase copy, no emoji, warm and plain,
no marketing fluff** (this is a hard rule of the design system). Use `UNKNOWN`
for anything you couldn't find. Dates are `YYYY-MM-DD`.

Each block maps 1:1 to a database table so the SQL step is mechanical.

````markdown
# real_data.md — gathered <DATE>

## site_settings   (one row)
- site_name: siddhant · 27
- description: <one-line site description>
- tagline: <short tagline>
- status_line: <hero eyebrow, e.g. "builder · new delhi">
- now_line: <"currently — …">
- email: <public email or UNKNOWN>
- socials:
    - github: https://github.com/Siddhant2713
    - linkedin: <url or UNKNOWN>
    - x: <url or UNKNOWN>
    - website: <url or UNKNOWN>
- resume_url: <url or UNKNOWN>

## about_page   (one row)
- pull_quote: <one memorable line, lowercase>
- body: |
    <2–5 short paragraphs, first person, lowercase. who he is, what he builds,
    what he cares about. weave in the OS-contribution thread. plain mdx/markdown.>
- interests: <comma-separated, short>
- experience:            # newest first
    - { range: "2023 — now", role: "<role · org>", note: "<one line>" }
    - ...
- education:
    - { range: "2020 — 2024", school: "<school>", note: "<degree / one line>" }
    - ...
- values:
    - { title: "<value>", note: "<one line on why>" }
    - ...
- resume_url: <url or UNKNOWN>

## projects   (many rows — one block each)
### <title, lowercase>
- slug: <kebab-case>
- summary: <1–2 sentences, lowercase>
- tech_stack: [<a>, <b>, <c>]
- repo_url: <url>
- demo_url: <url or UNKNOWN>
- role: <role or UNKNOWN>
- metric: <short proof pill or UNKNOWN>
- status: shipped | wip | archived
- featured: true|false        # true if pinned on github
- started_at: <YYYY-MM-DD or UNKNOWN>
- shipped_at: <YYYY-MM-DD or UNKNOWN>
- tags: [<topic>, <topic>]
- body: |
    <optional longer case-study notes from the README; UNKNOWN if thin>
### <next project…>

## milestones   (many rows — one line each)
# category ∈ education | project | hackathon | achievement | certification
- { date: "YYYY-MM-DD", category: "education",     title: "<…>", description: "<…>", link_url: "<url or UNKNOWN>" }
- { date: "YYYY-MM-DD", category: "project",        title: "contributed to <repo>", description: "<what/PR>", link_url: "<pr url>" }
- { date: "YYYY-MM-DD", category: "certification",  title: "<cert>", description: "<issuer>", link_url: "<url>" }
- { date: "YYYY-MM-DD", category: "achievement",    title: "<award>", description: "<…>", link_url: "<url or UNKNOWN>" }
- ...

## now_page   (one row — current snapshot)
- location: <city or UNKNOWN>
- last_updated: <YYYY-MM-DD = today>
- blocks:              # a few of: building / learning / reading / focus / goals
    - { title: "building", body: "<what he's building now — infer from latest active repo>" }
    - { title: "learning", body: "<or UNKNOWN>" }

## uses_page   (optional — only if you found real evidence)
- groups:
    - { group: "<editor / hardware / languages>", items: [ { name: "<…>", note: "<…>" } ] }
# if no evidence, write: (no data found — leave empty)

## categories   (for blog posts — likely none)
# he has no blog. write: (none)

## tags   (deduped list pulled from repo topics)
- <tag>, <tag>, <tag>, …

## raw_notes
# anything useful that didn't fit above: star counts, follower counts,
# ambiguous dates, links to double-check, decisions you made and why.
````

---

## 6. Working method (how to actually do this in the browser)

1. **Open a fresh tab** for each profile; don't reuse unrelated tabs.
2. **GitHub first, fully** (§2) — it's 80% of the value. Use the repositories
   list as your checklist and don't stop until every non-trivial source repo is
   recorded.
3. Prefer **reading the rendered page text** over screenshots for capturing
   copy (READMEs, bios, descriptions) — it's more accurate for exact strings and
   URLs. Use screenshots only when layout matters.
4. **Write to `real_data.md` incrementally** as you finish each platform, so
   nothing is lost if the session is interrupted. Append, then reconcile at the
   end.
5. If a page won't load, a login wall appears, or a tool errors **2–3 times**,
   stop and tell Siddhant what's blocking you rather than looping.
6. When done, end `real_data.md` with a short **`## coverage` checklist**: which
   sources you covered, which you skipped and why, and anything he should verify
   by hand (especially dates and metrics).

---

## 7. Field-mapping cheat sheet (so nothing is orphaned)

| you found (source) | goes to (real_data.md block → db table.field) |
|---|---|
| GitHub bio / linked accounts | site_settings.socials, .email, .status_line |
| GitHub profile README | about_page.body, site_settings.tagline |
| GitHub repo (each) | projects.* |
| repo topics | tags, projects.tags |
| pinned repo | projects.featured = true |
| merged PR to external repo | milestones (category project/achievement) |
| repo stars milestone / release | milestones (category achievement) |
| LinkedIn experience | about_page.experience[], milestones |
| LinkedIn education | about_page.education[], milestones (education) |
| LinkedIn cert | milestones (certification) |
| LinkedIn award | milestones (achievement) |
| X handle / bio | site_settings.socials.x, .tagline |
| current activity (latest repo) | now_page.blocks |

---

*After `real_data.md` exists, hand it back to the main Claude session — it will
generate the seed SQL (`INSERT` statements) that match `supabase/migrations/0001_init.sql`.*

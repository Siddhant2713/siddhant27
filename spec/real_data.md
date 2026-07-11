# real_data.md — gathered 2026-07-10

## site_settings   (one row)
- site_name: siddhant · 27
- description: builder shipping ai-powered tools and full-stack web apps
- tagline: stop guessing, start owning — small tools that do real work
- status_line: builder · bengaluru
- now_line: currently — building ai agents and llmops tooling
- email: UNKNOWN
- socials:
  - github: https://github.com/Siddhant2713
  - linkedin: https://www.linkedin.com/in/siddhant-sawant-991814315
  - x: https://x.com/SiddhantS2731
  - website: UNKNOWN
  - huggingface: https://huggingface.co/sid2713
- resume_url: UNKNOWN

## about_page   (one row)
- pull_quote: i build agents, not templates.
- body: |
    i'm siddhant, a builder based in bengaluru, studying data science at iit
    madras and computer science at scaler school of technology. most of what i
    make sits at the seam between ai and full-stack web work — i wire language
    models into real workflows instead of bolting a chatbot onto a page.

    lately that's meant an ai cold-outreach agent that researches leads and
    writes personalized emails, an llmops cost-observability dashboard, and a
    contract-analysis tool that turns dense legal pdfs into plain-english risk
    reports. i care about systems that degrade gracefully, keep secrets on the
    server, and don't fall over when the api quota runs out.

    i also like the unglamorous parts — rate limiters, retry fallbacks, rls
    policies, docker multi-stage builds. i contribute back to open source too,
    including a merged fix for race conditions and blocking calls in a legal-tech
    rag service, and i'm a contributor with girlscript summer of code.
- interests: ai agents, llmops, full-stack, rag, react, fastapi, supabase
- experience:            # newest first
  - { range: "2026 — now", role: "contributor · girlscript summer of code", note: "open-source contributor (part-time)" }
- education:
  - { range: "2025 — 2029", school: "indian institute of technology, madras", note: "bachelor's, data science" }
  - { range: "2025 — 2029", school: "scaler school of technology", note: "bachelor's, computer science" }
  - { range: "2020 — 2024", school: "jawahar navodaya vidyalaya (jnv)", note: "10th 90% / 12th 84%; nvs volleyball nationalist" }
- values:
  - { title: "real over demo", note: "ship things that survive contact with real data and real quota limits" }
  - { title: "secrets stay server-side", note: "api keys never touch the browser bundle" }
  - { title: "graceful degradation", note: "the app should still work when a dependency is down" }
- resume_url: UNKNOWN

## projects   (many rows — one block each)

### salesagent
- slug: salesagent
- summary: a self-hostable ai cold-outreach platform — gemini researches each lead with live google search grounding, writes three personalized email variants, sends via your own gmail, and learns which tone converts.
- tech_stack: [fastapi, python, react, vite, tailwind, sqlalchemy, gemini 2.5 flash, docker]
- repo_url: https://github.com/Siddhant2713/SalesAgent
- demo_url: https://salesagent-743969482174.asia-south1.run.app/
- role: solo
- metric: 2 gemini calls per lead · jwt + fernet-encrypted creds
- status: shipped
- featured: true
- started_at: 2026-05-02
- shipped_at: 2026-05-15
- tags: [ai, agents, fastapi, react, outreach]
- body: |
    two-stage ai pipeline (company enrichment via google-search grounding, then
    structured 3-variant generation with pydantic schemas). fastapi backend
    serves the react spa in production from one container. jwt auth, bcrypt,
    fernet credential encryption at rest, per-ip + gemini token-bucket rate
    limiting, sqlite-to-postgres swappable, ci via github actions.

### tokensense
- slug: tokensense
- summary: an open-source llmops observability platform that tracks and optimizes ai and cloud spend — a deterministic rules engine, an ai analyst, and a smart-router sdk that routes prompts to the cheapest capable model.
- tech_stack: [react 19, typescript, vite, express, turborepo, pnpm, gemini, recharts]
- repo_url: https://github.com/Siddhant2713/TokenSense
- demo_url: UNKNOWN
- role: UNKNOWN
- metric: 2 stars · 1 fork · proxy-first ingestion, <50ms overhead
- status: wip
- featured: true
- started_at: 2026-03-26
- shipped_at: UNKNOWN
- tags: [llmops, observability, typescript, monorepo]
- body: |
    turborepo + pnpm monorepo with shared @tokensense/types and rules-engine
    packages that run in both browser and node. proxy gateway for openai /
    anthropic / google, non-blocking queued ingestion, server-side gemini so
    keys never hit the bundle, and a graceful mock-data fallback. phase 1 of a
    phased roadmap toward a full enterprise platform (readme says phase 0–1 done).

### kova
- slug: kova
- summary: a full-stack luxury fashion e-commerce platform with an editorial storefront and a data-dense admin dashboard, built from a single codebase.
- tech_stack: [react 19, vite, tailwind, framer motion, supabase, react hook form, react router 7]
- repo_url: https://github.com/Siddhant2713/KOVA
- demo_url: https://kova-rust.vercel.app
- role: solo
- metric: supabase rls enforced at the db layer
- status: shipped
- featured: true
- started_at: 2026-03-20
- shipped_at: 2026-04-01
- tags: [ecommerce, react, supabase, design]
- body: |
    layered architecture (pages → hooks → services → supabase), a custom warm
    luxury design-token system, dark mode via data-theme, optimistic cart /
    wishlist, compare table, recently-viewed, reviews, and a full admin crud with
    supabase storage uploads. row-level security is the real access control;
    frontend guards are ux only. described in the readme as a college project.

### dayos.v1
- slug: dayos-v1
- summary: a productivity tool with focus sessions and calendar integration, built on react and supabase with google oauth sign-in.
- tech_stack: [react, vite, supabase, postgres, google oauth]
- repo_url: https://github.com/Siddhant2713/DAYOS.V1
- demo_url: https://dayos-v1.vercel.app
- role: UNKNOWN
- metric: UNKNOWN
- status: shipped
- featured: true
- started_at: 2026-01-12
- shipped_at: 2026-01-13
- tags: [productivity, react, supabase]
- body: |
    react + vite front end backed by supabase postgres with schema and migration
    files for calendar accounts and focus sessions. google oauth via a vite
    client-id env. (readme is largely the vite starter template plus setup docs.)

### deepfake detector
- slug: deepfake-detector
- summary: a forensic deepfake tool that not only flags whether a video is fake but localizes when in the timeline the manipulation occurs, with per-segment confidence scoring and json export.
- tech_stack: [react 19, vite, tailwind, fastapi, opencv, pytorch, docker]
- repo_url: https://github.com/Siddhant2713/DeepFake_Detector.
- demo_url: https://huggingface.co/spaces/sid2713/DeepFake_Detector
- role: UNKNOWN
- metric: temporal localization · multi-modal (video + image)
- status: wip
- featured: true
- started_at: 2026-01-16
- shipped_at: UNKNOWN
- tags: [ml, forensics, computer-vision, fastapi]
- body: |
    decoupled react spa + fastapi backend, opencv frame extraction, pytorch-ready
    inference, dockerized multi-stage build deployed on hugging face spaces.
    currently in "logic verification mode" — a mock expert engine demonstrates the
    pipeline while the architecture stays plug-and-play for real model weights.

### lexguard
- slug: lexguard
- summary: an ai contract-intelligence tool that turns dense pdf/docx legal agreements into risk-assessed plain-english summaries, with a document-grounded rag chat assistant.
- tech_stack: [fastapi, python, gemini, chromadb, sentence-transformers, next.js, firebase, gsap]
- repo_url: https://github.com/Siddhant2713/LexGuard
- demo_url: UNKNOWN
- role: UNKNOWN
- metric: multi-pass analysis · local chromadb rag · sse streaming
- status: wip
- featured: false
- started_at: 2026-05-17
- shipped_at: UNKNOWN
- tags: [ai, rag, legal-tech, fastapi, nextjs]
- body: |
    multi-pass gemini pipeline (structural extraction → granular risk analysis →
    executive aggregation) with strict pydantic schemas, local all-minilm-l6-v2
    embeddings in chromadb for sub-ms retrieval, sse-streamed grounded rag chat,
    and firestore/firebase persistence. next.js "financial terminal" ui.

### careconnect
- slug: careconnect
- summary: an elderly-assistant web app with medication reminders, sos alerts, contacts management, voice commands, and ai assistance.
- tech_stack: [react, vite, node, express, mongodb]
- repo_url: https://github.com/Siddhant2713/CareConnect
- demo_url: UNKNOWN
- role: UNKNOWN
- metric: UNKNOWN
- status: shipped
- featured: false
- started_at: 2025-12-17
- shipped_at: 2025-12-17
- tags: [healthcare, react, node, mongodb]
- body: |
    react + vite frontend with a node/express + mongodb backend; folder structure
    labeled "hackathon" suggesting a hackathon build.

### battlestation
- slug: battlestation
- summary: a 3d web app for building a custom pc, pairing a react/three.js frontend with a node/express backend and jwt auth.
- tech_stack: [react, typescript, vite, three.js, tailwind, framer motion, gsap, zustand, node, express]
- repo_url: https://github.com/Siddhant2713/BattleStation
- demo_url: UNKNOWN
- role: UNKNOWN
- metric: 1 star · immersive 3d via react-three-fiber
- status: shipped
- featured: false
- started_at: 2025-11-29
- shipped_at: 2025-12-17
- tags: [3d, threejs, react, typescript]
- body: |
    three.js / react-three-fiber visualizations with framer motion + gsap
    animation and zustand state, backed by an express api with jwt auth and
    in-memory mock data (extensible to mongodb/sql).

### onlystudy
- slug: onlystudy
- summary: an ai platform that turns a text prompt into a ~3-minute educational animation, automating scriptwriting through rendering and stitching separate scenes into one seamless video.
- tech_stack: [python, streamlit]
- repo_url: https://github.com/Siddhant2713/OnlyStudy
- demo_url: UNKNOWN
- role: UNKNOWN
- metric: theory → analogy → example lesson structure
- status: shipped
- featured: false
- started_at: 2025-11-27
- shipped_at: 2025-11-27
- tags: [ai, education, python, streamlit]
- body: |
    automated video pipeline that structures a lesson (theory, analogy, example),
    generates three scenes to work around context-window limits, and stitches
    them into one mp4. streamlit dark-mode ui with real-time terminal logs.

## milestones   (many rows — one line each)
# category ∈ education | project | hackathon | achievement | certification
- { date: "2026-06-01", category: "project", title: "contributed to nyay-setu-working", description: "merged pr fixing ragservice initialization crash, race conditions, and blocking api calls", link_url: "https://github.com/viru0909-dev/nyay-setu-working/pull/688" }
- { date: "2026-05-15", category: "project", title: "shipped salesagent", description: "ai cold-outreach agent deployed on google cloud run", link_url: "https://github.com/Siddhant2713/SalesAgent" }
- { date: "2026-05-01", category: "achievement", title: "contributor at girlscript summer of code", description: "open-source contributor (part-time)", link_url: "https://gssoc.girlscript.org/profile/1334e218-dbdf-4bfb-847f-7940051a89d5" }
- { date: "2026-03-26", category: "project", title: "started tokensense", description: "open-source llmops cost-observability platform (2 github stars)", link_url: "https://github.com/Siddhant2713/TokenSense" }
- { date: "2026-01-16", category: "project", title: "started deepfake detector", description: "temporal deepfake forensic tool on hugging face spaces", link_url: "https://huggingface.co/spaces/sid2713/DeepFake_Detector" }
- { date: "2025-07-01", category: "education", title: "started b.s. at iit madras", description: "bachelor's, data science (2025–2029)", link_url: "UNKNOWN" }
- { date: "2025-08-01", category: "education", title: "started b.s. at scaler school of technology", description: "bachelor's, computer science (2025–2029)", link_url: "UNKNOWN" }
- { date: "2024-05-01", category: "education", title: "graduated jawahar navodaya vidyalaya", description: "10th 90% / 12th 84%; nvs volleyball nationalist", link_url: "UNKNOWN" }

## now_page   (one row — current snapshot)
- location: bengaluru
- last_updated: 2026-07-10
- blocks:
  - { title: "building", body: "codecrafters (java) — his most recently pushed repo — plus continuing ai agent and llmops work" }
  - { title: "studying", body: "data science at iit madras and computer science at scaler school of technology" }
  - { title: "contributing", body: "open source with girlscript summer of code" }

## uses_page   (optional — only if you found real evidence)
- groups:
  - (no data found — leave empty)

## categories   (for blog posts — likely none)
# (none)

## tags   (deduped list pulled from repo topics)
- ai, agents, llmops, rag, fastapi, python, react, typescript, vite, tailwind, supabase, nextjs, threejs, node, express, mongodb, streamlit, ecommerce, computer-vision, ml, productivity, legal-tech, healthcare
# note: no repo had github topics set; tags above are inferred from readmes/languages

## raw_notes
# - github: siddhant sawant (@Siddhant2713), bengaluru karnataka, github pro, joined 2022-07-27.
#   228 contributions in last year, 1 follower / 1 following, 17 public repos.
# - linkedin: linkedin.com/in/siddhant-sawant-991814315 — headline "IITM'29 || SST'29",
#   392 connections, 400 followers. NO about section, NO certifications, NO honors/awards.
# - x: x.com/SiddhantS2731 — "Siddhant Sawant", joined feb 2025, 77 following / 3 followers,
#   8 posts, NO bio text. pinned/latest post is philosophical (about ai), not a launch.
# - only extra provable handle: hugging face "sid2713" (from deepfake demo link).
# - pinned github repos (5): salesagent, tokensense, kova, dayos.v1, deepfake_detector => featured=true.
# - stars: tokensense 2 (+1 fork), battlestation 1; everything else 0.
# - open-source: ONE merged pr to an external repo (nyay-setu-working #688, merged 2026-06-01).
# - forks in his account (not treated as his projects): nyay-setu-working, goboxd, internhack, xaytheon, bolt.diy.
# - private repos skipped per instructions.
# - education dates use jul/aug start; iit madras jul 2025–jul 2029, scaler aug 2025–jun 2029, jnv jul 2020–may 2024.
# - gssoc experience "May 2026 – Present · 3 mos"; gssoc profile: https://gssoc.girlscript.org/profile/1334e218-dbdf-4bfb-847f-7940051a89d5

## coverage checklist
# COVERED:
#  - github profile + all 17 public source repos (9 non-trivial recorded); 1 merged external pr as milestone.
#  - LINKEDIN: full — experience (gssoc), education (3 schools), location, headline. no about/certs/honors exist.
#  - X: handle (@SiddhantS2731) + confirmed no bio; joined feb 2025.
# SKIPPED / NOT FOUND:
#  - linkedin about/certs/honors: none present on the profile.
#  - x bio: empty.
#  - private + forked repos: intentionally excluded.
# VERIFY BY HAND:
#  - all shipped_at dates (some are single-day spans / inferred) and readme-claimed metrics.
#  - email, resume_url, personal website: still UNKNOWN — needs siddhant's input.
#  - whether tokensense / deepfake / lexguard should be "wip" vs "shipped".
#  - tagline/status_line wording (my phrasing — adjust to taste).
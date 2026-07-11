-- ============================================================
-- 0002_seed_content — real portfolio data (spec/real_data.md)
--
-- Singletons (site_settings, about_page, now_page) already have a
-- default row from 0001, so they are UPDATEd, not inserted.
-- Projects / milestones / tags are inserted; slugged rows upsert on
-- their unique slug so this is safe to re-apply.
--
-- Voice rule (design system): lowercase copy, no emoji — preserved as
-- gathered. Long text uses dollar-quoting to avoid apostrophe escaping.
-- ============================================================

begin;

-- ---------- site_settings (singleton id = true) ----------
update site_settings set
  site_name   = 'siddhant · 27',
  description = 'builder shipping ai-powered tools and full-stack web apps',
  tagline     = 'stop guessing, start owning — small tools that do real work',
  status_line = 'builder · bengaluru',
  now_line    = 'currently — building ai agents and llmops tooling',
  email       = null,          -- UNKNOWN in real_data.md
  resume_url  = null,          -- UNKNOWN
  socials     = $json${
    "github": "https://github.com/Siddhant2713",
    "linkedin": "https://www.linkedin.com/in/siddhant-sawant-991814315",
    "x": "https://x.com/SiddhantS2731",
    "huggingface": "https://huggingface.co/sid2713"
  }$json$::jsonb
where id = true;

-- ---------- about_page (singleton id = true) ----------
update about_page set
  pull_quote = 'i build agents, not templates.',
  body = $md$i'm siddhant, a builder based in bengaluru, studying data science at iit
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
rag service, and i'm a contributor with girlscript summer of code.$md$,
  interests = 'ai agents, llmops, full-stack, rag, react, fastapi, supabase',
  experience = $json$[
    {"range": "2026 — now", "role": "contributor · girlscript summer of code", "note": "open-source contributor (part-time)"}
  ]$json$::jsonb,
  education = $json$[
    {"range": "2025 — 2029", "school": "indian institute of technology, madras", "note": "bachelor's, data science"},
    {"range": "2025 — 2029", "school": "scaler school of technology", "note": "bachelor's, computer science"},
    {"range": "2020 — 2024", "school": "jawahar navodaya vidyalaya (jnv)", "note": "10th 90% / 12th 84%; nvs volleyball nationalist"}
  ]$json$::jsonb,
  "values" = $json$[
    {"title": "real over demo", "note": "ship things that survive contact with real data and real quota limits"},
    {"title": "secrets stay server-side", "note": "api keys never touch the browser bundle"},
    {"title": "graceful degradation", "note": "the app should still work when a dependency is down"}
  ]$json$::jsonb,
  resume_url = null
where id = true;

-- ---------- now_page (singleton id = true) ----------
update now_page set
  location     = 'bengaluru',
  last_updated = date '2026-07-10',
  blocks = $json$[
    {"title": "building", "body": "codecrafters (java) — his most recently pushed repo — plus continuing ai agent and llmops work"},
    {"title": "studying", "body": "data science at iit madras and computer science at scaler school of technology"},
    {"title": "contributing", "body": "open source with girlscript summer of code"}
  ]$json$::jsonb
where id = true;

-- ---------- projects ----------
-- Note: per-project tags from real_data.md are dropped (no projects.tags
-- column in the schema). deepfake repo_url trailing '.' stripped (typo).
insert into projects
  (title, slug, summary, body, tech_stack, repo_url, demo_url, role, metric,
   status, featured, started_at, shipped_at, published)
values
  ('salesagent', 'salesagent',
   'a self-hostable ai cold-outreach platform — gemini researches each lead with live google search grounding, writes three personalized email variants, sends via your own gmail, and learns which tone converts.',
   $md$two-stage ai pipeline (company enrichment via google-search grounding, then
structured 3-variant generation with pydantic schemas). fastapi backend
serves the react spa in production from one container. jwt auth, bcrypt,
fernet credential encryption at rest, per-ip + gemini token-bucket rate
limiting, sqlite-to-postgres swappable, ci via github actions.$md$,
   array['fastapi','python','react','vite','tailwind','sqlalchemy','gemini 2.5 flash','docker'],
   'https://github.com/Siddhant2713/SalesAgent',
   'https://salesagent-743969482174.asia-south1.run.app/',
   'solo', '2 gemini calls per lead · jwt + fernet-encrypted creds',
   'shipped', true, date '2026-05-02', date '2026-05-15', true),

  ('tokensense', 'tokensense',
   'an open-source llmops observability platform that tracks and optimizes ai and cloud spend — a deterministic rules engine, an ai analyst, and a smart-router sdk that routes prompts to the cheapest capable model.',
   $md$turborepo + pnpm monorepo with shared @tokensense/types and rules-engine
packages that run in both browser and node. proxy gateway for openai /
anthropic / google, non-blocking queued ingestion, server-side gemini so
keys never hit the bundle, and a graceful mock-data fallback. phase 1 of a
phased roadmap toward a full enterprise platform (readme says phase 0–1 done).$md$,
   array['react 19','typescript','vite','express','turborepo','pnpm','gemini','recharts'],
   'https://github.com/Siddhant2713/TokenSense',
   null, null, '2 stars · 1 fork · proxy-first ingestion, <50ms overhead',
   'wip', true, date '2026-03-26', null, true),

  ('kova', 'kova',
   'a full-stack luxury fashion e-commerce platform with an editorial storefront and a data-dense admin dashboard, built from a single codebase.',
   $md$layered architecture (pages → hooks → services → supabase), a custom warm
luxury design-token system, dark mode via data-theme, optimistic cart /
wishlist, compare table, recently-viewed, reviews, and a full admin crud with
supabase storage uploads. row-level security is the real access control;
frontend guards are ux only. described in the readme as a college project.$md$,
   array['react 19','vite','tailwind','framer motion','supabase','react hook form','react router 7'],
   'https://github.com/Siddhant2713/KOVA',
   'https://kova-rust.vercel.app',
   'solo', 'supabase rls enforced at the db layer',
   'shipped', true, date '2026-03-20', date '2026-04-01', true),

  ('dayos.v1', 'dayos-v1',
   'a productivity tool with focus sessions and calendar integration, built on react and supabase with google oauth sign-in.',
   $md$react + vite front end backed by supabase postgres with schema and migration
files for calendar accounts and focus sessions. google oauth via a vite
client-id env. (readme is largely the vite starter template plus setup docs.)$md$,
   array['react','vite','supabase','postgres','google oauth'],
   'https://github.com/Siddhant2713/DAYOS.V1',
   'https://dayos-v1.vercel.app',
   null, null,
   'shipped', true, date '2026-01-12', date '2026-01-13', true),

  ('deepfake detector', 'deepfake-detector',
   'a forensic deepfake tool that not only flags whether a video is fake but localizes when in the timeline the manipulation occurs, with per-segment confidence scoring and json export.',
   $md$decoupled react spa + fastapi backend, opencv frame extraction, pytorch-ready
inference, dockerized multi-stage build deployed on hugging face spaces.
currently in "logic verification mode" — a mock expert engine demonstrates the
pipeline while the architecture stays plug-and-play for real model weights.$md$,
   array['react 19','vite','tailwind','fastapi','opencv','pytorch','docker'],
   'https://github.com/Siddhant2713/DeepFake_Detector',
   'https://huggingface.co/spaces/sid2713/DeepFake_Detector',
   null, 'temporal localization · multi-modal (video + image)',
   'wip', true, date '2026-01-16', null, true),

  ('lexguard', 'lexguard',
   'an ai contract-intelligence tool that turns dense pdf/docx legal agreements into risk-assessed plain-english summaries, with a document-grounded rag chat assistant.',
   $md$multi-pass gemini pipeline (structural extraction → granular risk analysis →
executive aggregation) with strict pydantic schemas, local all-minilm-l6-v2
embeddings in chromadb for sub-ms retrieval, sse-streamed grounded rag chat,
and firestore/firebase persistence. next.js "financial terminal" ui.$md$,
   array['fastapi','python','gemini','chromadb','sentence-transformers','next.js','firebase','gsap'],
   'https://github.com/Siddhant2713/LexGuard',
   null, null, 'multi-pass analysis · local chromadb rag · sse streaming',
   'wip', false, date '2026-05-17', null, true),

  ('careconnect', 'careconnect',
   'an elderly-assistant web app with medication reminders, sos alerts, contacts management, voice commands, and ai assistance.',
   $md$react + vite frontend with a node/express + mongodb backend; folder structure
labeled "hackathon" suggesting a hackathon build.$md$,
   array['react','vite','node','express','mongodb'],
   'https://github.com/Siddhant2713/CareConnect',
   null, null, null,
   'shipped', false, date '2025-12-17', date '2025-12-17', true),

  ('battlestation', 'battlestation',
   'a 3d web app for building a custom pc, pairing a react/three.js frontend with a node/express backend and jwt auth.',
   $md$three.js / react-three-fiber visualizations with framer motion + gsap
animation and zustand state, backed by an express api with jwt auth and
in-memory mock data (extensible to mongodb/sql).$md$,
   array['react','typescript','vite','three.js','tailwind','framer motion','gsap','zustand','node','express'],
   'https://github.com/Siddhant2713/BattleStation',
   null, null, '1 star · immersive 3d via react-three-fiber',
   'shipped', false, date '2025-11-29', date '2025-12-17', true),

  ('onlystudy', 'onlystudy',
   'an ai platform that turns a text prompt into a ~3-minute educational animation, automating scriptwriting through rendering and stitching separate scenes into one seamless video.',
   $md$automated video pipeline that structures a lesson (theory, analogy, example),
generates three scenes to work around context-window limits, and stitches
them into one mp4. streamlit dark-mode ui with real-time terminal logs.$md$,
   array['python','streamlit'],
   'https://github.com/Siddhant2713/OnlyStudy',
   null, null, 'theory → analogy → example lesson structure',
   'shipped', false, date '2025-11-27', date '2025-11-27', true)
on conflict (slug) do update set
  title      = excluded.title,
  summary    = excluded.summary,
  body       = excluded.body,
  tech_stack = excluded.tech_stack,
  repo_url   = excluded.repo_url,
  demo_url   = excluded.demo_url,
  role       = excluded.role,
  metric     = excluded.metric,
  status     = excluded.status,
  featured   = excluded.featured,
  started_at = excluded.started_at,
  shipped_at = excluded.shipped_at,
  published  = excluded.published;

-- ---------- milestones ----------
-- Cleared first so re-applying does not duplicate (no natural unique key).
delete from milestones;
insert into milestones (date, category, title, description, link_url) values
  (date '2026-06-01', 'project', 'contributed to nyay-setu-working',
   'merged pr fixing ragservice initialization crash, race conditions, and blocking api calls',
   'https://github.com/viru0909-dev/nyay-setu-working/pull/688'),
  (date '2026-05-15', 'project', 'shipped salesagent',
   'ai cold-outreach agent deployed on google cloud run',
   'https://github.com/Siddhant2713/SalesAgent'),
  (date '2026-05-01', 'achievement', 'contributor at girlscript summer of code',
   'open-source contributor (part-time)',
   'https://gssoc.girlscript.org/profile/1334e218-dbdf-4bfb-847f-7940051a89d5'),
  (date '2026-03-26', 'project', 'started tokensense',
   'open-source llmops cost-observability platform (2 github stars)',
   'https://github.com/Siddhant2713/TokenSense'),
  (date '2026-01-16', 'project', 'started deepfake detector',
   'temporal deepfake forensic tool on hugging face spaces',
   'https://huggingface.co/spaces/sid2713/DeepFake_Detector'),
  (date '2025-08-01', 'education', 'started b.s. at scaler school of technology',
   'bachelor''s, computer science (2025–2029)', null),
  (date '2025-07-01', 'education', 'started b.s. at iit madras',
   'bachelor''s, data science (2025–2029)', null),
  (date '2024-05-01', 'education', 'graduated jawahar navodaya vidyalaya',
   '10th 90% / 12th 84%; nvs volleyball nationalist', null);

-- ---------- tags (taxonomy; no posts yet, kept for future use) ----------
insert into tags (name, slug) values
  ('ai','ai'), ('agents','agents'), ('llmops','llmops'), ('rag','rag'),
  ('fastapi','fastapi'), ('python','python'), ('react','react'),
  ('typescript','typescript'), ('vite','vite'), ('tailwind','tailwind'),
  ('supabase','supabase'), ('nextjs','nextjs'), ('threejs','threejs'),
  ('node','node'), ('express','express'), ('mongodb','mongodb'),
  ('streamlit','streamlit'), ('ecommerce','ecommerce'),
  ('computer-vision','computer-vision'), ('ml','ml'),
  ('productivity','productivity'), ('legal-tech','legal-tech'),
  ('healthcare','healthcare')
on conflict (slug) do nothing;

commit;

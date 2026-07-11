-- ============================================================
-- 0001_init — full content schema + RLS (spec/spec01.md §3, §8.4)
--
-- Security model (single owner):
--   anon          → SELECT only rows where published = true
--   authenticated → full CRUD (the only account is the owner)
-- RLS is the real write barrier; the /admin proxy is just UX.
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- enums ----------
create type project_status as enum ('shipped', 'wip', 'archived');
create type post_type as enum ('article', 'research-note', 'experiment', 'til');
create type milestone_category as enum
  ('education', 'project', 'hackathon', 'achievement', 'certification');

-- ---------- updated_at trigger ----------
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- taxonomy ----------
create table categories (
  id    uuid primary key default gen_random_uuid(),
  name  text not null,
  slug  text not null unique,
  color text -- ember-family hex or token name
);

create table tags (
  id   uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

-- ---------- projects ----------
create table projects (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  slug            text not null unique,
  summary         text not null default '',
  body            text,                    -- mdx case study
  cover_image     text,                    -- storage url; fallback = gradient + glyph
  gallery         text[] not null default '{}',
  tech_stack      text[] not null default '{}',
  repo_url        text,
  demo_url        text,
  role            text,
  metric          text,                    -- on-card proof pill ("gemma-2b · Q4 · 100% offline")
  status          project_status not null default 'wip',
  featured        boolean not null default false,
  started_at      date,
  shipped_at      date,
  seo_title       text,
  seo_description text,
  og_image        text,
  canonical_url   text,
  published       boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create trigger projects_updated_at before update on projects
  for each row execute function set_updated_at();

-- ---------- posts ----------
create table posts (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  slug            text not null unique,
  description     text not null default '',
  type            post_type not null default 'article',
  body            text not null default '',
  cover_image     text,
  category_id     uuid references categories(id) on delete set null,
  reading_time    int,                     -- minutes, derived from body on save
  featured        boolean not null default false,
  pinned          boolean not null default false,
  seo_title       text,
  seo_description text,
  og_image        text,
  canonical_url   text,
  published       boolean not null default false,
  published_at    date,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create trigger posts_updated_at before update on posts
  for each row execute function set_updated_at();

create table post_tags (
  post_id uuid not null references posts(id) on delete cascade,
  tag_id  uuid not null references tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

-- ---------- milestones ----------
create table milestones (
  id          uuid primary key default gen_random_uuid(),
  date        date not null,
  title       text not null,
  description text,
  category    milestone_category not null,
  link_url    text,
  image       text,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger milestones_updated_at before update on milestones
  for each row execute function set_updated_at();

-- ---------- singletons (one row each; pk is a checked boolean) ----------
create table about_page (
  id         boolean primary key default true check (id),
  body       text,                          -- mdx story
  pull_quote text,
  experience jsonb not null default '[]',   -- [{range, role, note}]
  education  jsonb not null default '[]',   -- [{range, school, note}]
  interests  text,
  "values"   jsonb not null default '[]',   -- [{title, note}]
  resume_url text,
  published  boolean not null default true,
  updated_at timestamptz not null default now()
);
create trigger about_updated_at before update on about_page
  for each row execute function set_updated_at();

create table now_page (
  id           boolean primary key default true check (id),
  blocks       jsonb not null default '[]', -- [{title, body}] building/learning/reading/focus/goals
  last_updated date,
  location     text,
  published    boolean not null default true,
  updated_at   timestamptz not null default now()
);
create trigger now_updated_at before update on now_page
  for each row execute function set_updated_at();

create table uses_page (
  id         boolean primary key default true check (id),
  groups     jsonb not null default '[]',   -- [{group, items:[{name, note}]}]
  published  boolean not null default true,
  updated_at timestamptz not null default now()
);
create trigger uses_updated_at before update on uses_page
  for each row execute function set_updated_at();

create table site_settings (
  id            boolean primary key default true check (id),
  site_name     text not null default 'siddhant · 27',
  description   text not null default '',
  tagline       text,
  status_line   text,                       -- hero eyebrow ("builder · new delhi")
  now_line      text,                       -- hero pulse line ("currently — …")
  email         text,
  socials       jsonb not null default '{}', -- {github, linkedin, x, …}
  nav           jsonb not null default '[]',
  footer        jsonb not null default '{}',
  resume_url    text,
  default_theme text not null default 'system',
  newsletter    boolean not null default true,
  published     boolean not null default true,
  updated_at    timestamptz not null default now()
);
create trigger settings_updated_at before update on site_settings
  for each row execute function set_updated_at();

-- seed the singletons so the admin always has a row to edit
insert into about_page (id) values (true);
insert into now_page (id) values (true);
insert into uses_page (id) values (true);
insert into site_settings (id) values (true);

-- ---------- newsletter capture (public insert, owner read) ----------
create table subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  created_at timestamptz not null default now()
);

-- ============================================================
-- RLS — anon reads published; authenticated owner does everything
-- ============================================================
alter table categories    enable row level security;
alter table tags          enable row level security;
alter table projects      enable row level security;
alter table posts         enable row level security;
alter table post_tags     enable row level security;
alter table milestones    enable row level security;
alter table about_page    enable row level security;
alter table now_page      enable row level security;
alter table uses_page     enable row level security;
alter table site_settings enable row level security;
alter table subscribers   enable row level security;

-- taxonomy is public metadata (only ever referenced from published content)
create policy "anon read categories" on categories for select using (true);
create policy "anon read tags"       on tags       for select using (true);

create policy "anon read published projects"   on projects   for select using (published);
create policy "anon read published posts"      on posts      for select using (published);
create policy "anon read published milestones" on milestones for select using (published);
create policy "anon read post_tags of published posts" on post_tags for select
  using (exists (select 1 from posts p where p.id = post_id and p.published));

create policy "anon read about"    on about_page    for select using (published);
create policy "anon read now"      on now_page      for select using (published);
create policy "anon read uses"     on uses_page     for select using (published);
create policy "anon read settings" on site_settings for select using (published);

-- newsletter: anyone may subscribe, only the owner may read/manage
create policy "anon subscribe" on subscribers for insert with check (true);

-- the single authenticated user is the owner: full CRUD everywhere
create policy "owner all categories"  on categories    for all to authenticated using (true) with check (true);
create policy "owner all tags"        on tags          for all to authenticated using (true) with check (true);
create policy "owner all projects"    on projects      for all to authenticated using (true) with check (true);
create policy "owner all posts"       on posts         for all to authenticated using (true) with check (true);
create policy "owner all post_tags"   on post_tags     for all to authenticated using (true) with check (true);
create policy "owner all milestones"  on milestones    for all to authenticated using (true) with check (true);
create policy "owner all about"       on about_page    for all to authenticated using (true) with check (true);
create policy "owner all now"         on now_page      for all to authenticated using (true) with check (true);
create policy "owner all uses"        on uses_page     for all to authenticated using (true) with check (true);
create policy "owner all settings"    on site_settings for all to authenticated using (true) with check (true);
create policy "owner all subscribers" on subscribers   for all to authenticated using (true) with check (true);

-- ============================================================
-- Storage — covers / gallery / media: public read, owner write
-- ============================================================
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true), ('gallery', 'gallery', true), ('media', 'media', true)
on conflict (id) do nothing;

create policy "public read site media" on storage.objects for select
  using (bucket_id in ('covers', 'gallery', 'media'));
create policy "owner write site media" on storage.objects for insert to authenticated
  with check (bucket_id in ('covers', 'gallery', 'media'));
create policy "owner update site media" on storage.objects for update to authenticated
  using (bucket_id in ('covers', 'gallery', 'media'));
create policy "owner delete site media" on storage.objects for delete to authenticated
  using (bucket_id in ('covers', 'gallery', 'media'));

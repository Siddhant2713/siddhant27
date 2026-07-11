// Row types mirroring supabase/migrations/0001_init.sql.
// Content values are authored through the CMS — never hard-code them (§9).

export type ProjectStatus = "shipped" | "wip" | "archived";
export type PostType = "article" | "research-note" | "experiment" | "til";
export type MilestoneCategory =
  | "education"
  | "project"
  | "hackathon"
  | "achievement"
  | "certification";

export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string | null;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body: string | null;
  cover_image: string | null;
  gallery: string[];
  tech_stack: string[];
  repo_url: string | null;
  demo_url: string | null;
  role: string | null;
  metric: string | null;
  status: ProjectStatus;
  featured: boolean;
  started_at: string | null;
  shipped_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  description: string;
  type: PostType;
  body: string;
  cover_image: string | null;
  category_id: string | null;
  reading_time: number | null;
  featured: boolean;
  pinned: boolean;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  tags?: Tag[]; // hydrated from post_tags
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string | null;
  category: MilestoneCategory;
  link_url: string | null;
  image: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ExperienceEntry {
  range: string;
  role: string;
  note: string;
}
export interface EducationEntry {
  range: string;
  school: string;
  note: string;
}
export interface ValueEntry {
  title: string;
  note: string;
}
export interface AboutPage {
  id: true;
  body: string | null;
  pull_quote: string | null;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  interests: string | null;
  values: ValueEntry[];
  resume_url: string | null;
  published: boolean;
  updated_at: string;
}

export interface NowBlock {
  title: string;
  body: string;
}
export interface NowPage {
  id: true;
  blocks: NowBlock[];
  last_updated: string | null;
  location: string | null;
  published: boolean;
  updated_at: string;
}

export interface UsesItem {
  name: string;
  note: string;
}
export interface UsesGroup {
  group: string;
  items: UsesItem[];
}
export interface UsesPage {
  id: true;
  groups: UsesGroup[];
  published: boolean;
  updated_at: string;
}

export interface SiteSettings {
  id: true;
  site_name: string;
  description: string;
  tagline: string | null;
  status_line: string | null;
  now_line: string | null;
  email: string | null;
  socials: Record<string, string>;
  nav: { label: string; href: string }[];
  footer: Record<string, unknown>;
  resume_url: string | null;
  default_theme: string;
  newsletter: boolean;
  published: boolean;
  updated_at: string;
}

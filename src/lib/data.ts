import { unstable_cache } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import type {
  AboutPage,
  Milestone,
  NowPage,
  Post,
  Project,
  SiteSettings,
  Tag,
  UsesPage,
} from "@/lib/types";

// Public read layer. Every function tolerates a missing/unreachable Supabase
// project by returning empty data — pages then render their designed empty
// states instead of crashing (spec §9: components must degrade gracefully).
//
// Reads go through `unstable_cache`. These are Supabase client calls, not
// `fetch`, so Next cannot cache them on its own — without this every request
// (including every client-side navigation, because the public layout reads
// settings/posts/projects for ⌘K) pays a fresh round trip to Supabase and the
// whole route blocks on it. That is the documented tool for non-fetch data
// while the app is not on Cache Components
// (next/dist/docs/01-app/02-guides/caching-without-cache-components.md).
//
// Everything is tagged PUBLIC_TAG, which `revalidatePublic()` in the admin
// actions busts on publish, so the CMS stays as immediate as it was.
export const PUBLIC_TAG = "public-content";

// Wraps a reader so its result is shared across requests. The key must include
// every argument the reader varies on.
function cached<A extends unknown[], R>(
  fn: (...args: A) => Promise<R>,
  key: string,
) {
  return unstable_cache(fn, [key], { tags: [PUBLIC_TAG], revalidate: 300 });
}

async function rows<T>(query: PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  try {
    const { data, error } = await query;
    if (error) return [];
    return (data as T[]) ?? [];
  } catch {
    return [];
  }
}

async function row<T>(query: PromiseLike<{ data: unknown; error: unknown }>): Promise<T | null> {
  try {
    const { data, error } = await query;
    if (error) return null;
    return (data as T) ?? null;
  } catch {
    return null;
  }
}

// ---------- projects ----------

async function getProjectsUncached(): Promise<Project[]> {
  const db = publicClient();
  if (!db) return [];
  return rows<Project>(
    db
      .from("projects")
      .select("*")
      .order("featured", { ascending: false })
      .order("shipped_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false }),
  );
}

async function getFeaturedProjectsUncached(limit = 3): Promise<Project[]> {
  const db = publicClient();
  if (!db) return [];
  const featured = await rows<Project>(
    db.from("projects").select("*").eq("featured", true).order("shipped_at", { ascending: false, nullsFirst: false }).limit(limit),
  );
  if (featured.length >= limit) return featured;
  // pad with most recent non-featured so home never looks half-empty
  const rest = await rows<Project>(
    db
      .from("projects")
      .select("*")
      .eq("featured", false)
      .order("created_at", { ascending: false })
      .limit(limit - featured.length),
  );
  return [...featured, ...rest];
}

async function getProjectBySlugUncached(slug: string): Promise<Project | null> {
  const db = publicClient();
  if (!db) return null;
  return row<Project>(db.from("projects").select("*").eq("slug", slug).maybeSingle());
}

export async function getRelatedProjects(project: Project, limit = 2): Promise<Project[]> {
  const db = publicClient();
  if (!db) return [];
  return rows<Project>(
    db
      .from("projects")
      .select("*")
      .neq("id", project.id)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit),
  );
}

// ---------- posts ----------

const POST_WITH_TAGS = "*, post_tags(tags(*))";

type PostRow = Omit<Post, "tags"> & { post_tags?: { tags: Tag | null }[] };

function hydratePost(p: PostRow): Post {
  const tags = (p.post_tags ?? [])
    .map((pt) => pt.tags)
    .filter((t): t is Tag => Boolean(t));
  const { post_tags: _pt, ...rest } = p;
  void _pt;
  return { ...rest, tags };
}

async function getPostsUncached(): Promise<Post[]> {
  const db = publicClient();
  if (!db) return [];
  const data = await rows<PostRow>(
    db
      .from("posts")
      .select(POST_WITH_TAGS)
      .order("published_at", { ascending: false, nullsFirst: false }),
  );
  return data.map(hydratePost);
}

export async function getRecentPosts(limit = 5): Promise<Post[]> {
  const posts = await getPosts();
  return posts.slice(0, limit);
}

async function getPostBySlugUncached(slug: string): Promise<Post | null> {
  const db = publicClient();
  if (!db) return null;
  const data = await row<PostRow>(
    db.from("posts").select(POST_WITH_TAGS).eq("slug", slug).maybeSingle(),
  );
  return data ? hydratePost(data) : null;
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const posts = await getPosts();
  return posts.filter((p) => p.id !== post.id).slice(0, limit);
}

// ---------- milestones ----------

async function getMilestonesUncached(): Promise<Milestone[]> {
  const db = publicClient();
  if (!db) return [];
  return rows<Milestone>(db.from("milestones").select("*").order("date", { ascending: false }));
}

export async function getRecentMilestones(limit = 3): Promise<Milestone[]> {
  const all = await getMilestones();
  return all.slice(0, limit);
}

// ---------- singletons ----------

async function getAboutUncached(): Promise<AboutPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<AboutPage>(db.from("about_page").select("*").maybeSingle());
}

async function getNowUncached(): Promise<NowPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<NowPage>(db.from("now_page").select("*").maybeSingle());
}

async function getUsesUncached(): Promise<UsesPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<UsesPage>(db.from("uses_page").select("*").maybeSingle());
}

async function getSettingsUncached(): Promise<SiteSettings | null> {
  const db = publicClient();
  if (!db) return null;
  return row<SiteSettings>(db.from("site_settings").select("*").maybeSingle());
}

// ---------- formatting helpers (mono meta style: "2026 · jun") ----------

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

export function metaDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return `${d.getFullYear()} · ${MONTHS[d.getMonth()]}`;
}

export function longDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function monthYear(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

// ---------- cached public readers ----------

export const getProjects = cached(getProjectsUncached, "getProjects");
export const getFeaturedProjects = cached(getFeaturedProjectsUncached, "getFeaturedProjects");
export const getProjectBySlug = cached(getProjectBySlugUncached, "getProjectBySlug");
export const getPosts = cached(getPostsUncached, "getPosts");
export const getPostBySlug = cached(getPostBySlugUncached, "getPostBySlug");
export const getMilestones = cached(getMilestonesUncached, "getMilestones");
export const getAbout = cached(getAboutUncached, "getAbout");
export const getNow = cached(getNowUncached, "getNow");
export const getUses = cached(getUsesUncached, "getUses");
export const getSettings = cached(getSettingsUncached, "getSettings");

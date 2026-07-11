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

export async function getProjects(): Promise<Project[]> {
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

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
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

export async function getProjectBySlug(slug: string): Promise<Project | null> {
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

export async function getPosts(): Promise<Post[]> {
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

export async function getPostBySlug(slug: string): Promise<Post | null> {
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

export async function getMilestones(): Promise<Milestone[]> {
  const db = publicClient();
  if (!db) return [];
  return rows<Milestone>(db.from("milestones").select("*").order("date", { ascending: false }));
}

export async function getRecentMilestones(limit = 3): Promise<Milestone[]> {
  const all = await getMilestones();
  return all.slice(0, limit);
}

// ---------- singletons ----------

export async function getAbout(): Promise<AboutPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<AboutPage>(db.from("about_page").select("*").maybeSingle());
}

export async function getNow(): Promise<NowPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<NowPage>(db.from("now_page").select("*").maybeSingle());
}

export async function getUses(): Promise<UsesPage | null> {
  const db = publicClient();
  if (!db) return null;
  return row<UsesPage>(db.from("uses_page").select("*").maybeSingle());
}

export async function getSettings(): Promise<SiteSettings | null> {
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

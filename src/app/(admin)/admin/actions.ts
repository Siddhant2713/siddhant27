"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import readingTime from "reading-time";
import { createClient } from "@/lib/supabase/server";
import { PUBLIC_TAG } from "@/lib/data";
import type { SupabaseClient } from "@supabase/supabase-js";

// All admin mutations live here. Every action re-checks the session server-
// side (the proxy is only UX); RLS is the final barrier underneath.

type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

async function ownerClient(): Promise<SupabaseClient> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("not signed in");
  return supabase;
}

function fail(error: unknown): { ok: false; error: string } {
  return { ok: false, error: error instanceof Error ? error.message : String(error) };
}

// ---------- auth ----------

export async function signIn(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=1");
  redirect("/admin");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------- revalidation on publish (§2, §6.1) ----------

function revalidatePublic(paths: string[]) {
  // The public read layer is cached under one tag (see lib/data.ts); expiring
  // it is what actually makes new content visible — revalidatePath alone would
  // only drop the rendered HTML and re-render it from still-cached data.
  // updateTag (not revalidateTag) because publishing is read-your-own-writes:
  // it expires immediately, so the next request blocks on fresh data instead
  // of serving the editor back the version they just replaced.
  updateTag(PUBLIC_TAG);
  for (const p of ["/", "/rss.xml", "/sitemap.xml", ...paths]) revalidatePath(p);
}

// ---------- posts ----------

export interface PostDraft {
  id?: string;
  title: string;
  slug: string;
  description: string;
  type: string;
  body: string;
  cover_image?: string | null;
  category_id?: string | null;
  featured?: boolean;
  pinned?: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  published?: boolean;
  published_at?: string | null;
  tag_ids?: string[];
}

export async function savePost(draft: PostDraft): Promise<Result<{ id: string }>> {
  try {
    const db = await ownerClient();
    const { tag_ids, id, ...fields } = draft;
    const minutes = Math.max(1, Math.round(readingTime(draft.body ?? "").minutes));
    const record = { ...fields, reading_time: minutes };

    let postId = id;
    if (postId) {
      const { error } = await db.from("posts").update(record).eq("id", postId);
      if (error) throw error;
    } else {
      const { data, error } = await db.from("posts").insert(record).select("id").single();
      if (error) throw error;
      postId = data.id as string;
    }

    if (tag_ids) {
      await db.from("post_tags").delete().eq("post_id", postId);
      if (tag_ids.length) {
        const { error } = await db
          .from("post_tags")
          .insert(tag_ids.map((tag_id) => ({ post_id: postId, tag_id })));
        if (error) throw error;
      }
    }

    if (draft.published) revalidatePublic(["/writing", `/writing/${draft.slug}`]);
    revalidatePath("/admin/posts");
    return { ok: true, data: { id: postId } };
  } catch (e) {
    return fail(e);
  }
}

export async function publishPost(id: string, publish: boolean): Promise<Result> {
  try {
    const db = await ownerClient();
    const { data: post, error: readErr } = await db.from("posts").select("slug, published_at").eq("id", id).single();
    if (readErr) throw readErr;
    const { error } = await db
      .from("posts")
      .update({
        published: publish,
        published_at: publish ? (post.published_at ?? new Date().toISOString().slice(0, 10)) : post.published_at,
      })
      .eq("id", id);
    if (error) throw error;
    revalidatePublic(["/writing", `/writing/${post.slug}`]);
    revalidatePath("/admin/posts");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deletePost(id: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { data: post } = await db.from("posts").select("slug, published").eq("id", id).single();
    const { error } = await db.from("posts").delete().eq("id", id);
    if (error) throw error;
    if (post?.published) revalidatePublic(["/writing", `/writing/${post.slug}`]);
    revalidatePath("/admin/posts");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function duplicatePost(id: string): Promise<Result<{ id: string }>> {
  try {
    const db = await ownerClient();
    const { data: post, error: readErr } = await db.from("posts").select("*").eq("id", id).single();
    if (readErr) throw readErr;
    const { id: _id, created_at, updated_at, ...rest } = post;
    void _id; void created_at; void updated_at;
    const { data, error } = await db
      .from("posts")
      .insert({
        ...rest,
        title: `${post.title} (copy)`,
        slug: `${post.slug}-copy-${Date.now().toString(36)}`,
        published: false,
        published_at: null,
      })
      .select("id")
      .single();
    if (error) throw error;
    revalidatePath("/admin/posts");
    return { ok: true, data: { id: data.id as string } };
  } catch (e) {
    return fail(e);
  }
}

// ---------- projects ----------

export interface ProjectDraft {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  body?: string | null;
  cover_image?: string | null;
  gallery?: string[];
  tech_stack?: string[];
  repo_url?: string | null;
  demo_url?: string | null;
  role?: string | null;
  metric?: string | null;
  status?: string;
  featured?: boolean;
  started_at?: string | null;
  shipped_at?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  published?: boolean;
}

export async function saveProject(draft: ProjectDraft): Promise<Result<{ id: string }>> {
  try {
    const db = await ownerClient();
    const { id, ...fields } = draft;
    let projectId = id;
    if (projectId) {
      const { error } = await db.from("projects").update(fields).eq("id", projectId);
      if (error) throw error;
    } else {
      const { data, error } = await db.from("projects").insert(fields).select("id").single();
      if (error) throw error;
      projectId = data.id as string;
    }
    if (draft.published) revalidatePublic(["/projects", `/projects/${draft.slug}`]);
    revalidatePath("/admin/projects");
    return { ok: true, data: { id: projectId } };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteProject(id: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { data: project } = await db.from("projects").select("slug, published").eq("id", id).single();
    const { error } = await db.from("projects").delete().eq("id", id);
    if (error) throw error;
    if (project?.published) revalidatePublic(["/projects", `/projects/${project.slug}`]);
    revalidatePath("/admin/projects");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ---------- milestones ----------

export interface MilestoneDraft {
  id?: string;
  date: string;
  title: string;
  description?: string | null;
  category: string;
  link_url?: string | null;
  published?: boolean;
}

export async function saveMilestone(draft: MilestoneDraft): Promise<Result<{ id: string }>> {
  try {
    const db = await ownerClient();
    const { id, ...fields } = draft;
    let milestoneId = id;
    if (milestoneId) {
      const { error } = await db.from("milestones").update(fields).eq("id", milestoneId);
      if (error) throw error;
    } else {
      const { data, error } = await db.from("milestones").insert(fields).select("id").single();
      if (error) throw error;
      milestoneId = data.id as string;
    }
    revalidatePublic(["/timeline"]);
    revalidatePath("/admin/milestones");
    return { ok: true, data: { id: milestoneId } };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteMilestone(id: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db.from("milestones").delete().eq("id", id);
    if (error) throw error;
    revalidatePublic(["/timeline"]);
    revalidatePath("/admin/milestones");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ---------- taxonomy ----------

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function createTag(name: string): Promise<Result<{ id: string }>> {
  try {
    const db = await ownerClient();
    const { data, error } = await db
      .from("tags")
      .insert({ name: name.trim(), slug: slugify(name) })
      .select("id")
      .single();
    if (error) throw error;
    revalidatePath("/admin/taxonomy");
    return { ok: true, data: { id: data.id as string } };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteTag(id: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db.from("tags").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/admin/taxonomy");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function createCategory(name: string, color?: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db
      .from("categories")
      .insert({ name: name.trim(), slug: slugify(name), color: color ?? null });
    if (error) throw error;
    revalidatePath("/admin/taxonomy");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCategory(id: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db.from("categories").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/admin/taxonomy");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ---------- singletons (site settings + about/now/uses) ----------

export async function saveSingleton(
  table: "site_settings" | "about_page" | "now_page" | "uses_page",
  fields: Record<string, unknown>,
): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db.from(table).upsert({ id: true, ...fields });
    if (error) throw error;
    const routes: Record<string, string[]> = {
      site_settings: ["/", "/contact"],
      about_page: ["/about"],
      now_page: ["/now"],
      uses_page: ["/uses"],
    };
    revalidatePublic(routes[table]);
    revalidatePath("/admin/settings");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// ---------- editor live preview ----------

// Renders draft MDX through THE shared renderer and returns the React tree
// over the RSC wire — the editor renders it directly, so preview ==
// production by construction (no second pipeline, §7).
export async function renderPreview(
  body: string,
): Promise<{ ok: true; node: React.ReactNode } | { ok: false; error: string }> {
  try {
    await ownerClient();
    const { renderMdx } = await import("@/lib/mdx");
    const { content } = await renderMdx(body ?? "");
    return { ok: true, node: content };
  } catch (e) {
    return fail(e);
  }
}

// ---------- media ----------

export async function deleteMedia(bucket: string, path: string): Promise<Result> {
  try {
    const db = await ownerClient();
    const { error } = await db.storage.from(bucket).remove([path]);
    if (error) throw error;
    revalidatePath("/admin/media");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

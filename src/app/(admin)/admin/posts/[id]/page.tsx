import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { createClient } from "@/lib/supabase/server";
import type { Category, Post, Tag } from "@/lib/types";

// Post editor route — /admin/posts/new opens an empty editor; anything else
// loads the post (with tags) for editing.
export default async function AdminPostEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: tags }, { data: categories }] = await Promise.all([
    supabase.from("tags").select("*").order("name"),
    supabase.from("categories").select("*").order("name"),
  ]);

  let post: Post | null = null;
  if (id !== "new") {
    const { data } = await supabase
      .from("posts")
      .select("*, post_tags(tags(*))")
      .eq("id", id)
      .maybeSingle();
    if (!data) notFound();
    const { post_tags, ...rest } = data as Post & { post_tags: { tags: Tag | null }[] };
    post = {
      ...(rest as Post),
      tags: (post_tags ?? []).map((pt) => pt.tags).filter((t): t is Tag => Boolean(t)),
    };
  }

  return (
    <PostEditor
      post={post}
      allTags={(tags ?? []) as Tag[]}
      categories={(categories ?? []) as Category[]}
    />
  );
}

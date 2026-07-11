import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContentTable, type ContentRow } from "@/components/admin/ContentTable";
import { deletePost, duplicatePost } from "@/app/(admin)/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { monthYear } from "@/lib/data";

// Posts list — table with status pills, search + filter, row actions.
export default async function AdminPostsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("id, title, slug, type, published, updated_at")
    .order("updated_at", { ascending: false });

  const rows: ContentRow[] = (data ?? []).map((p) => ({
    id: p.id,
    title: p.title || "untitled",
    slug: p.slug,
    published: p.published,
    meta: p.type,
    updated: monthYear(p.updated_at),
    viewHref: `/writing/${p.slug}`,
  }));

  return (
    <div className="adm-fade">
      <div className="mb-[22px] flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-2.5">posts</Eyebrow>
          <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
            writing
          </h1>
        </div>
        <Link href="/admin/posts/new" className="btn btn-primary">+ new post</Link>
      </div>
      <ContentTable
        rows={rows}
        editBase="/admin/posts"
        singular="post"
        onDelete={deletePost}
        onDuplicate={duplicatePost}
      />
    </div>
  );
}

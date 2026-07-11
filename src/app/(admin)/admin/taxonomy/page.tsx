import { Eyebrow } from "@/components/ui/Eyebrow";
import { TaxonomyManager, type CategoryWithCount, type TagWithCount } from "@/components/admin/TaxonomyManager";
import { createClient } from "@/lib/supabase/server";
import type { Category, Tag } from "@/lib/types";

// Taxonomy — tags + categories with usage counts.
export default async function AdminTaxonomyPage() {
  const supabase = await createClient();

  const [{ data: tags }, { data: categories }, { data: postTags }, { data: posts }] =
    await Promise.all([
      supabase.from("tags").select("*").order("name"),
      supabase.from("categories").select("*").order("name"),
      supabase.from("post_tags").select("tag_id"),
      supabase.from("posts").select("category_id"),
    ]);

  const tagCounts = new Map<string, number>();
  for (const pt of postTags ?? []) tagCounts.set(pt.tag_id, (tagCounts.get(pt.tag_id) ?? 0) + 1);
  const catCounts = new Map<string, number>();
  for (const p of posts ?? [])
    if (p.category_id) catCounts.set(p.category_id, (catCounts.get(p.category_id) ?? 0) + 1);

  const tagsWithCount: TagWithCount[] = ((tags ?? []) as Tag[]).map((t) => ({
    ...t,
    count: tagCounts.get(t.id) ?? 0,
  }));
  const categoriesWithCount: CategoryWithCount[] = ((categories ?? []) as Category[]).map((c) => ({
    ...c,
    count: catCounts.get(c.id) ?? 0,
  }));

  return (
    <div className="adm-fade">
      <div className="mb-[22px]">
        <Eyebrow className="mb-2.5">library</Eyebrow>
        <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
          taxonomy
        </h1>
      </div>
      <TaxonomyManager tags={tagsWithCount} categories={categoriesWithCount} />
    </div>
  );
}

import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContentTable, type ContentRow } from "@/components/admin/ContentTable";
import { deleteProject } from "@/app/(admin)/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { monthYear } from "@/lib/data";

// Projects list — same table shell as posts.
export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id, title, slug, status, published, updated_at")
    .order("updated_at", { ascending: false });

  const rows: ContentRow[] = (data ?? []).map((p) => ({
    id: p.id,
    title: p.title || "untitled",
    slug: p.slug,
    published: p.published,
    meta: p.status,
    updated: monthYear(p.updated_at),
    viewHref: `/projects/${p.slug}`,
  }));

  return (
    <div className="adm-fade">
      <div className="mb-[22px] flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-2.5">projects</Eyebrow>
          <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
            projects
          </h1>
        </div>
        <Link href="/admin/projects/new" className="btn btn-primary">+ new project</Link>
      </div>
      <ContentTable rows={rows} editBase="/admin/projects" singular="project" onDelete={deleteProject} />
    </div>
  );
}

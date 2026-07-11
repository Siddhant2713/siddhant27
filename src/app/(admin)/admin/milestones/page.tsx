import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContentTable, type ContentRow } from "@/components/admin/ContentTable";
import { deleteMilestone } from "@/app/(admin)/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { monthYear } from "@/lib/data";

// Milestones list — same table shell.
export default async function AdminMilestonesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("milestones")
    .select("id, title, date, category, published, updated_at")
    .order("date", { ascending: false });

  const rows: ContentRow[] = (data ?? []).map((m) => ({
    id: m.id,
    title: m.title || "untitled",
    slug: monthYear(m.date),
    published: m.published,
    meta: m.category,
    updated: monthYear(m.updated_at),
    viewHref: "/timeline",
  }));

  return (
    <div className="adm-fade">
      <div className="mb-[22px] flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-2.5">milestones</Eyebrow>
          <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
            timeline
          </h1>
        </div>
        <Link href="/admin/milestones/new" className="btn btn-primary">+ new milestone</Link>
      </div>
      <ContentTable rows={rows} editBase="/admin/milestones" singular="milestone" onDelete={deleteMilestone} />
    </div>
  );
}

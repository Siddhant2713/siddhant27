import { notFound } from "next/navigation";
import { MilestoneEditor } from "@/components/admin/MilestoneEditor";
import { createClient } from "@/lib/supabase/server";
import type { Milestone } from "@/lib/types";

export default async function AdminMilestoneEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let milestone: Milestone | null = null;
  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("milestones").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    milestone = data as Milestone;
  }

  return <MilestoneEditor milestone={milestone} />;
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";
import { saveMilestone } from "@/app/(admin)/admin/actions";
import type { Milestone } from "@/lib/types";

// Milestone editor — a small calm form (no MDX body needed).
export function MilestoneEditor({ milestone }: { milestone: Milestone | null }) {
  const router = useRouter();
  const { toast, fire } = useToast();
  const [pending, startTransition] = useTransition();

  const [date, setDate] = useState(milestone?.date ?? new Date().toISOString().slice(0, 10));
  const [title, setTitle] = useState(milestone?.title ?? "");
  const [description, setDescription] = useState(milestone?.description ?? "");
  const [category, setCategory] = useState(milestone?.category ?? "project");
  const [linkUrl, setLinkUrl] = useState(milestone?.link_url ?? "");
  const [published, setPublished] = useState(milestone?.published ?? true);

  const save = () =>
    startTransition(async () => {
      const res = await saveMilestone({
        id: milestone?.id,
        date,
        title,
        description: description || null,
        category,
        link_url: linkUrl || null,
        published,
      });
      if (res.ok) {
        fire({ title: "saved.", body: "the timeline is up to date." });
        router.push("/admin/milestones");
        router.refresh();
      } else {
        fire({ title: "couldn't save.", body: res.error, variant: "error" });
      }
    });

  return (
    <div className="adm-fade max-w-[560px]">
      <div className="mb-[22px] flex items-center gap-3.5">
        <Link href="/admin/milestones" className="adm-rowbtn" style={{ borderColor: "var(--border)" }} title="back">
          <Icon name="arrowLeft" size={16} />
        </Link>
        <div className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 4px var(--accent-soft)" }} />
          editor · milestone
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface-raised p-6 shadow-e1">
        <div>
          <label className="mb-1.5 block text-[0.82rem] font-semibold">title</label>
          <input className="adm-in w-full" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="shipped …" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-[0.82rem] font-semibold">date</label>
            <input type="date" className="adm-in w-full font-mono text-[0.85rem]" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="mb-1.5 block text-[0.82rem] font-semibold">category</label>
            <select className="adm-in w-full font-mono text-[0.85rem]" value={category} onChange={(e) => setCategory(e.target.value as Milestone["category"])}>
              <option value="education">education</option>
              <option value="project">project</option>
              <option value="hackathon">hackathon</option>
              <option value="achievement">achievement</option>
              <option value="certification">certification</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-[0.82rem] font-semibold">description (one line)</label>
          <input className="adm-in w-full" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-[0.82rem] font-semibold">link url</label>
          <input className="adm-in w-full font-mono text-[0.8rem]" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="https://…" />
        </div>
        <label className="flex cursor-pointer items-center gap-2.5 text-[0.88rem]">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} style={{ accentColor: "var(--accent)", width: 17, height: 17 }} />
          visible on the public timeline
        </label>
        <div className="flex gap-2.5 pt-1">
          <button type="button" className="btn btn-primary" disabled={pending || !title.trim()} onClick={save}>
            save
          </button>
          <Link href="/admin/milestones" className="btn btn-secondary">cancel</Link>
        </div>
      </div>

      <ToastView toast={toast} />
    </div>
  );
}

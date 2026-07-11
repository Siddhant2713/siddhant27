"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { Badge } from "@/components/ui/DataDisplay";
import { EmptyState } from "@/components/ui/States";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";

export interface ContentRow {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  meta?: string; // tags / type / category summary
  updated: string; // pre-formatted mono date
  viewHref?: string; // public url when published
}

// Generic admin content table: search · status filter · rows with edit /
// view / duplicate / delete actions · empty state (Admin.dc.html §list).
export function ContentTable({
  rows,
  editBase,
  singular,
  onDelete,
  onDuplicate,
}: {
  rows: ContentRow[];
  editBase: string; // e.g. /admin/posts
  singular: string; // e.g. post
  onDelete: (id: string) => Promise<{ ok: boolean; error?: string }>;
  onDuplicate?: (id: string) => Promise<{ ok: boolean; data?: { id: string }; error?: string }>;
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [confirming, setConfirming] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { toast, fire } = useToast();
  const router = useRouter();

  const shown = useMemo(
    () =>
      rows.filter((r) => {
        if (status === "published" && !r.published) return false;
        if (status === "draft" && r.published) return false;
        return r.title.toLowerCase().includes(q.toLowerCase());
      }),
    [rows, q, status],
  );

  const chip = (value: typeof status, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => setStatus(value)}
      className="cursor-pointer rounded-full border px-[9px] py-1 font-mono text-[0.72rem] transition-all"
      style={
        status === value
          ? { borderColor: "var(--accent)", background: "var(--accent)", color: "var(--on-accent)" }
          : { borderColor: "var(--border-strong)", background: "transparent", color: "var(--text-secondary)" }
      }
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[200px] flex-1">
          <span className="pointer-events-none absolute left-[11px] top-1/2 -translate-y-1/2 text-ink-muted">
            <Icon name="search" size={15} />
          </span>
          <input
            className="adm-in w-full pl-8"
            placeholder="filter by title…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5">{[chip("all", "all"), chip("published", "published"), chip("draft", "drafts")]}</div>
      </div>

      {shown.length ? (
        <div className="overflow-hidden rounded-lg border border-line bg-surface-raised">
          <div className="grid items-center gap-3.5 border-b border-line bg-surface px-[18px] py-[11px] font-mono text-[0.66rem] uppercase tracking-[0.06em] text-ink-muted [grid-template-columns:1fr_110px_130px_100px]">
            <span>title</span>
            <span>status</span>
            <span className="adm-hide-sm">updated</span>
            <span className="text-right">actions</span>
          </div>
          {shown.map((r) => (
            <div
              key={r.id}
              className="adm-row grid items-center gap-3.5 border-b border-line px-[18px] py-3.5 last:border-b-0 [grid-template-columns:1fr_110px_130px_100px]"
            >
              <Link href={`${editBase}/${r.id}`} className="min-w-0 no-underline">
                <div className="truncate text-[0.92rem] font-medium text-ink">{r.title}</div>
                <div className="mt-0.5 truncate font-mono text-[0.68rem] text-ink-muted">
                  /{r.slug}
                  {r.meta ? ` · ${r.meta}` : ""}
                </div>
              </Link>
              <span>
                <Badge variant={r.published ? "published" : "draft"}>
                  {r.published ? "published" : "draft"}
                </Badge>
              </span>
              <span className="adm-hide-sm font-mono text-[0.72rem] text-ink-secondary">{r.updated}</span>
              <span className="flex justify-end gap-1">
                <Link href={`${editBase}/${r.id}`} className="adm-rowbtn" title="edit">
                  <Icon name="edit" size={15} />
                </Link>
                {r.viewHref && r.published && (
                  <a className="adm-rowbtn" href={r.viewHref} target="_blank" rel="noopener noreferrer" title="view">
                    <Icon name="eye" size={15} />
                  </a>
                )}
                {onDuplicate && (
                  <button
                    type="button"
                    className="adm-rowbtn"
                    title="duplicate"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const res = await onDuplicate(r.id);
                        if (res.ok && res.data) {
                          fire({ title: "duplicated.", body: "opening the copy…" });
                          router.push(`${editBase}/${res.data.id}`);
                        } else fire({ title: "couldn't duplicate.", variant: "error" });
                      })
                    }
                  >
                    <Icon name="copy" size={15} />
                  </button>
                )}
                {confirming === r.id ? (
                  <button
                    type="button"
                    className="adm-rowbtn"
                    style={{ color: "var(--danger)", borderColor: "var(--danger)" }}
                    title="confirm delete"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        const res = await onDelete(r.id);
                        setConfirming(null);
                        if (res.ok) {
                          fire({ title: "deleted.", variant: "warn" });
                          router.refresh();
                        } else fire({ title: "couldn't delete.", body: res.error, variant: "error" });
                      })
                    }
                  >
                    <Icon name="check" size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="adm-rowbtn"
                    title="delete"
                    onClick={() => setConfirming(r.id)}
                    onBlur={() => setConfirming(null)}
                  >
                    <Icon name="trash" size={15} />
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="nothing here yet"
          action={
            <Link href={`${editBase}/new`} className="btn btn-primary">
              + new {singular}
            </Link>
          }
        >
          the shelf fills up as you ship. start the first one.
        </EmptyState>
      )}
      <ToastView toast={toast} />
    </>
  );
}

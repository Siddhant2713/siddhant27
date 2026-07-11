"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Badge } from "@/components/ui/DataDisplay";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";
import { createCategory, createTag, deleteCategory, deleteTag } from "@/app/(admin)/admin/actions";
import type { Category, Tag } from "@/lib/types";

export interface TagWithCount extends Tag {
  count: number;
}
export interface CategoryWithCount extends Category {
  count: number;
}

// Taxonomy — tags (usage counts, inline create, delete) + categories with
// ember-family color swatches (Admin.dc.html §taxonomy).
export function TaxonomyManager({
  tags,
  categories,
}: {
  tags: TagWithCount[];
  categories: CategoryWithCount[];
}) {
  const router = useRouter();
  const { toast, fire } = useToast();
  const [newTag, setNewTag] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [pending, startTransition] = useTransition();

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, okMsg: string) =>
    startTransition(async () => {
      const res = await fn();
      if (res.ok) {
        fire({ title: okMsg });
        router.refresh();
      } else {
        fire({ title: "that didn't work.", body: res.error, variant: "error" });
      }
    });

  return (
    <div className="adm-2col grid items-start gap-5 [grid-template-columns:1fr_1fr]">
      <div className="rounded-lg border border-line bg-surface-raised p-[22px] shadow-e1">
        <h3 className="m-0 mb-1 font-serif text-[1.1rem] font-semibold">tags</h3>
        <p className="mb-4 mt-0 text-[0.85rem] text-ink-secondary">tags cut across all content types.</p>
        <div className="mb-[18px] flex gap-2">
          <input
            className="adm-in flex-1"
            placeholder="new tag…"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && newTag.trim()) {
                run(() => createTag(newTag), "tag added.");
                setNewTag("");
              }
            }}
          />
          <button
            type="button"
            className="btn btn-secondary"
            disabled={pending || !newTag.trim()}
            onClick={() => {
              run(() => createTag(newTag), "tag added.");
              setNewTag("");
            }}
          >
            add
          </button>
        </div>
        {tags.length ? (
          tags.map((t) => (
            <div key={t.id} className="flex items-center gap-3 border-b border-line py-[11px] last:border-b-0">
              <span className="flex-1 font-mono text-[0.85rem] text-ink">{t.name}</span>
              <span className="font-mono text-[0.72rem] text-ink-muted">
                {t.count} post{t.count === 1 ? "" : "s"}
              </span>
              <button
                type="button"
                className="adm-rowbtn"
                title={t.count ? "still in use" : "delete"}
                disabled={pending || t.count > 0}
                style={t.count ? { opacity: 0.35, cursor: "not-allowed" } : undefined}
                onClick={() => run(() => deleteTag(t.id), "tag deleted.")}
              >
                <Icon name="trash" size={14} />
              </button>
            </div>
          ))
        ) : (
          <p className="text-[0.85rem] text-ink-muted">no tags yet — they get created here or inline in the editor.</p>
        )}
      </div>

      <div className="rounded-lg border border-line bg-surface-raised p-[22px] shadow-e1">
        <h3 className="m-0 mb-1 font-serif text-[1.1rem] font-semibold">categories</h3>
        <p className="mb-4 mt-0 text-[0.85rem] text-ink-secondary">one per post, ember-family colors.</p>
        <div className="mb-[18px] flex gap-2">
          <input
            className="adm-in flex-1"
            placeholder="new category…"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && newCategory.trim()) {
                run(() => createCategory(newCategory), "category added.");
                setNewCategory("");
              }
            }}
          />
          <button
            type="button"
            className="btn btn-secondary"
            disabled={pending || !newCategory.trim()}
            onClick={() => {
              run(() => createCategory(newCategory), "category added.");
              setNewCategory("");
            }}
          >
            add
          </button>
        </div>
        {categories.length ? (
          categories.map((c) => (
            <div key={c.id} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
              <span
                className="flex-none rounded-full"
                style={{ width: 12, height: 12, background: c.color ?? "var(--accent)" }}
              />
              <Badge variant="type">{c.name}</Badge>
              <span className="flex-1" />
              <span className="font-mono text-[0.72rem] text-ink-muted">{c.count}</span>
              <button
                type="button"
                className="adm-rowbtn"
                title={c.count ? "still in use" : "delete"}
                disabled={pending || c.count > 0}
                style={c.count ? { opacity: 0.35, cursor: "not-allowed" } : undefined}
                onClick={() => run(() => deleteCategory(c.id), "category deleted.")}
              >
                <Icon name="trash" size={14} />
              </button>
            </div>
          ))
        ) : (
          <p className="text-[0.85rem] text-ink-muted">no categories yet.</p>
        )}
      </div>

      <ToastView toast={toast} />
    </div>
  );
}

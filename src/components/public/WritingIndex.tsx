"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PostRow } from "@/components/ui/Cards";
import { Badge } from "@/components/ui/DataDisplay";
import { EmptyState } from "@/components/ui/States";
import { longDate } from "@/lib/data";
import type { Post, PostType } from "@/lib/types";

const FILTERS: { label: string; value: PostType | "all" }[] = [
  { label: "all", value: "all" },
  { label: "article", value: "article" },
  { label: "research-note", value: "research-note" },
  { label: "experiment", value: "experiment" },
  { label: "til", value: "til" },
];

// Writing index — type filter chips · pinned card · dated rows grouped by
// year (Writing.dc.html).
export function WritingIndex({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<PostType | "all">("all");

  const filtered = useMemo(
    () => posts.filter((p) => filter === "all" || p.type === filter),
    [posts, filter],
  );
  const pinned = filter === "all" ? posts.find((p) => p.pinned || p.featured) : undefined;
  const listed = filtered.filter((p) => p.id !== pinned?.id);

  const groups = useMemo(() => {
    const byYear = new Map<string, Post[]>();
    for (const p of listed) {
      const year = (p.published_at ?? p.created_at).slice(0, 4);
      byYear.set(year, [...(byYear.get(year) ?? []), p]);
    }
    return [...byYear.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [listed]);

  return (
    <>
      <section className="flex flex-wrap items-center gap-2.5 pb-8">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className="fchip"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </section>

      {pinned && (
        <section className="pb-10">
          <Link
            href={`/writing/${pinned.slug}`}
            className="card-lift block rounded-lg border border-line bg-surface-raised p-6 no-underline"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.06em]"
                style={{ color: "var(--accent-strong)" }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 2l1.5 6H15l-3.5 3 1.5 6-5-4-5 4 1.5-6L1 8h4.5z" />
                </svg>
                pinned
              </span>
              <Badge variant="type">{pinned.type}</Badge>
            </div>
            <h2
              className="m-0 mb-2.5 font-serif font-semibold text-ink"
              style={{ fontSize: "1.5rem", letterSpacing: "-0.015em" }}
            >
              {pinned.title}
            </h2>
            <p className="m-0 mb-3.5 text-base leading-[1.6] text-ink-secondary">
              {pinned.description}
            </p>
            <div className="font-mono text-[0.8125rem] text-ink-muted">
              {longDate(pinned.published_at)}
              {pinned.reading_time ? ` · ${pinned.reading_time} min read` : ""}
            </div>
          </Link>
        </section>
      )}

      <section className="pb-10">
        {groups.length ? (
          groups.map(([year, items]) => (
            <div key={year} className="mb-6">
              <div className="mb-1 border-b border-line pb-1 pt-1.5 font-mono text-[0.8125rem] tracking-[0.04em] text-ink-muted">
                {year}
              </div>
              {items.map((p) => (
                <PostRow key={p.id} post={p} />
              ))}
            </div>
          ))
        ) : (
          <EmptyState
            title="nothing here yet"
            action={
              filter !== "all" ? (
                <button type="button" className="btn btn-secondary" onClick={() => setFilter("all")}>
                  read everything
                </button>
              ) : undefined
            }
          >
            {filter === "all"
              ? "the archive fills up as you write."
              : "no posts of this type — try another filter, or read everything."}
          </EmptyState>
        )}
      </section>
    </>
  );
}

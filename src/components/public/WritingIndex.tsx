"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PostRow } from "@/components/ui/Cards";
import { Badge } from "@/components/ui/DataDisplay";
import { EmptyState } from "@/components/ui/States";
import { Panel, StatusDot } from "@/components/ui/Primitives";
import { longDate } from "@/lib/data";
import type { Post, PostType } from "@/lib/types";

const FILTERS: { label: string; value: PostType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Article", value: "article" },
  { label: "Research note", value: "research-note" },
  { label: "Experiment", value: "experiment" },
  { label: "TIL", value: "til" },
];

// Writing index — type filter chips · pinned card · rows grouped by year,
// each year's rows sitting inside one panel.
export function WritingIndex({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<PostType | "all">("all");

  const filtered = useMemo(
    () => posts.filter((p) => filter === "all" || p.type === filter),
    [posts, filter],
  );
  const pinned =
    filter === "all" ? posts.find((p) => p.pinned || p.featured) : undefined;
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
      <div className="flex flex-wrap items-center justify-center gap-2 pb-12" data-reveal>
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
      </div>

      {pinned && (
        <div className="pb-12" data-reveal>
          <Link
            href={`/writing/${pinned.slug}`}
            className="card-lift block rounded-3xl border border-hairline bg-page p-6 no-underline"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 font-mono text-fg-50"
                style={{ fontSize: "var(--text-2xs)" }}
              >
                Pinned
              </span>
              <Badge variant="type">{pinned.type}</Badge>
            </div>
            <h2
              className="m-0 mb-2.5 font-serif font-medium"
              style={{ fontSize: "1.5rem", lineHeight: "var(--leading-snug)" }}
            >
              {pinned.title}
            </h2>
            <p
              className="m-0 mb-3.5 text-fg-65"
              style={{
                fontSize: "var(--text-ui)",
                lineHeight: "var(--leading-relaxed)",
              }}
            >
              {pinned.description}
            </p>
            <div
              className="font-mono text-fg-45"
              style={{ fontSize: "var(--text-2xs)" }}
            >
              {longDate(pinned.published_at)}
              {pinned.reading_time ? ` · ${pinned.reading_time} min read` : ""}
            </div>
          </Link>
        </div>
      )}

      {groups.length ? (
        groups.map(([year, items]) => (
          <div key={year} className="mb-12" data-reveal>
            <div
              className="mb-4 flex items-center gap-3 font-mono text-fg-50"
              style={{ fontSize: "var(--text-2xs)" }}
            >
              <StatusDot size={6} />
              <span>{year}</span>
            </div>
            <Panel>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {items.map((p) => (
                  <PostRow key={p.id} post={p} />
                ))}
              </ul>
            </Panel>
          </div>
        ))
      ) : (
        <EmptyState
          title="Nothing here yet"
          action={
            filter !== "all" ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFilter("all")}
              >
                Read everything
              </button>
            ) : undefined
          }
        >
          {filter === "all"
            ? "The archive fills up as you write."
            : "No posts of this type — try another filter, or read everything."}
        </EmptyState>
      )}
    </>
  );
}

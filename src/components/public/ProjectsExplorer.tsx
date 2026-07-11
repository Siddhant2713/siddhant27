"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ui/Cards";
import { EmptyState } from "@/components/ui/States";
import type { Project } from "@/lib/types";

// Projects grid — tech-tag filter chips + recent/featured sort
// (Projects.dc.html). Filter chips are derived from the published data so
// nothing is ever hard-coded.
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [sort, setSort] = useState<"recent" | "featured">("recent");

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    for (const p of projects) for (const t of p.tech_stack) count.set(t, (count.get(t) ?? 0) + 1);
    return [...count.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([t]) => t);
  }, [projects]);

  const shown = useMemo(() => {
    const filtered = projects.filter((p) => filter === "all" || p.tech_stack.includes(filter));
    return [...filtered].sort((a, b) => {
      if (sort === "featured" && a.featured !== b.featured) return a.featured ? -1 : 1;
      const ad = a.shipped_at ?? a.created_at;
      const bd = b.shipped_at ?? b.created_at;
      return bd.localeCompare(ad);
    });
  }, [projects, filter, sort]);

  return (
    <>
      <section className="flex flex-wrap items-center gap-2.5 border-b border-line pb-8">
        <button type="button" className="fchip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          all
        </button>
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className="fchip"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 font-mono text-[0.8125rem] text-ink-muted">
          <span>sort</span>
          <button
            type="button"
            className="fchip"
            style={{ borderColor: "var(--border-strong)", color: "var(--text)" }}
            onClick={() => setSort((s) => (s === "recent" ? "featured" : "recent"))}
          >
            {sort}
          </button>
        </div>
      </section>

      <section className="py-8">
        {shown.length ? (
          <div
            className="grid gap-[18px]"
            style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
          >
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={filter === "all" ? "no projects yet" : "no projects in this filter"}
            action={
              filter !== "all" ? (
                <button type="button" className="btn btn-secondary" onClick={() => setFilter("all")}>
                  see everything
                </button>
              ) : undefined
            }
          >
            {filter === "all"
              ? "the shelf fills up as you ship. the first one's the hardest."
              : "nothing tagged that — yet. try another filter, or see everything."}
          </EmptyState>
        )}
      </section>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ui/Cards";
import { ProjectDeck } from "@/components/public/ProjectDeck";
import { EmptyState } from "@/components/ui/States";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/lib/types";

// Projects — tech-tag filter chips driving two presentations of the same set:
// the hover-spread deck from the handoff on wide screens, and the card grid
// below 850px, where the deck has no hover to spread it and no room to fan.
// Only one is ever in the layout, so the hidden one costs no shader contexts
// (ShaderBackdrop only initialises once it scrolls into view).
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [sort, setSort] = useState<"recent" | "featured">("recent");

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    for (const p of projects)
      for (const t of p.tech_stack) count.set(t, (count.get(t) ?? 0) + 1);
    return [...count.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([t]) => t);
  }, [projects]);

  const shown = useMemo(() => {
    const filtered = projects.filter(
      (p) => filter === "all" || p.tech_stack.includes(filter),
    );
    return [...filtered].sort((a, b) => {
      if (sort === "featured" && a.featured !== b.featured)
        return a.featured ? -1 : 1;
      const ad = a.shipped_at ?? a.created_at;
      const bd = b.shipped_at ?? b.created_at;
      return bd.localeCompare(ad);
    });
  }, [projects, filter, sort]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2" data-reveal>
        <button
          type="button"
          className="fchip"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All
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
        <button
          type="button"
          className="fchip"
          onClick={() => setSort((s) => (s === "recent" ? "featured" : "recent"))}
          title="Toggle sort"
        >
          Sort: {sort === "recent" ? "Recent" : "Featured"}
        </button>
      </div>

      {shown.length ? (
        <>
          {/* the spread — wide screens only */}
          <div className="hidden pt-8 min-[850px]:block">
            {/* keyed on the filter so the deck re-fans when the set changes */}
            <ProjectDeck key={`${filter}-${sort}`} projects={shown} />
          </div>

          {/* the grid — touch and narrow screens */}
          <div className="grid gap-7 pt-14 min-[850px]:hidden">
            {shown.map((p, i) => (
              <div key={p.id} data-reveal>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center" data-reveal>
            <Button href={`/projects/${shown[0].slug}`} variant="secondary">
              Read a case study
              <span className="arr">
                <Icon name="arrowRight" size={16} />
              </span>
            </Button>
          </div>
        </>
      ) : (
        <div className="pt-14">
          <EmptyState
            title={
              filter === "all" ? "No projects yet" : "No projects in this filter"
            }
            action={
              filter !== "all" ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setFilter("all")}
                >
                  See everything
                </button>
              ) : undefined
            }
          >
            {filter === "all"
              ? "The shelf fills up as you ship. The first one's the hardest."
              : "Nothing tagged that — yet. Try another filter, or see everything."}
          </EmptyState>
        </div>
      )}
    </>
  );
}

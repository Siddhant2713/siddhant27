"use client";

import { useMemo, useState } from "react";
import { Tag } from "@/components/ui/DataDisplay";
import { EmptyState } from "@/components/ui/States";
import { monthYear } from "@/lib/data";
import type { Milestone, MilestoneCategory } from "@/lib/types";

const CATEGORIES: { label: string; value: MilestoneCategory | "all" }[] = [
  { label: "all", value: "all" },
  { label: "education", value: "education" },
  { label: "project", value: "project" },
  { label: "hackathon", value: "hackathon" },
  { label: "achievement", value: "achievement" },
  { label: "cert", value: "certification" },
];

// Timeline — category chips + reverse-chron vertical rail with ember node
// dots (Timeline.dc.html).
export function TimelineExplorer({ milestones }: { milestones: Milestone[] }) {
  const [filter, setFilter] = useState<MilestoneCategory | "all">("all");

  const shown = useMemo(
    () => milestones.filter((m) => filter === "all" || m.category === filter),
    [milestones, filter],
  );

  return (
    <>
      <section className="flex flex-wrap items-center gap-2.5 pb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            className="fchip"
            aria-pressed={filter === c.value}
            onClick={() => setFilter(c.value)}
          >
            {c.label}
            {c.value === "all" && (
              <span style={{ opacity: 0.6 }}> · {milestones.length}</span>
            )}
          </button>
        ))}
      </section>

      <section className="pb-10">
        {shown.length ? (
          <div className="relative pl-7">
            <div
              className="absolute"
              style={{ left: 6.5, top: 12, bottom: 12, width: 1.5, background: "var(--border)" }}
            />
            {shown.map((m) => (
              <div key={m.id} className="relative py-3.5">
                <span
                  className="absolute"
                  style={{
                    left: -25,
                    top: 20,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    boxShadow: "0 0 0 4px var(--accent-soft)",
                  }}
                />
                <div className="mb-[5px] font-mono text-[0.75rem] text-ink-muted">
                  {monthYear(m.date)}
                </div>
                <div className="mb-[5px] flex flex-wrap items-baseline gap-2.5">
                  {m.link_url ? (
                    <a
                      className="ember text-[1.0625rem] font-medium"
                      href={m.link_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {m.title}
                    </a>
                  ) : (
                    <span className="text-[1.0625rem] font-medium text-ink">{m.title}</span>
                  )}
                  <Tag>{m.category === "certification" ? "cert" : m.category}</Tag>
                </div>
                {m.description && (
                  <div className="max-w-[60ch] text-[0.95rem] leading-[1.55] text-ink-secondary">
                    {m.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title={filter === "all" ? "no milestones yet" : "nothing in this category"}
            action={
              filter !== "all" ? (
                <button type="button" className="btn btn-secondary" onClick={() => setFilter("all")}>
                  see the whole record
                </button>
              ) : undefined
            }
          >
            {filter === "all"
              ? "the record builds itself as you go."
              : "no milestones tagged that yet — see the whole record."}
          </EmptyState>
        )}
      </section>
    </>
  );
}

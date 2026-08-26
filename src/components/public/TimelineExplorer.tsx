"use client";

import { useMemo, useState } from "react";
import { Tag } from "@/components/ui/DataDisplay";
import { EmptyState } from "@/components/ui/States";
import { StatusDot } from "@/components/ui/Primitives";
import { monthYear } from "@/lib/data";
import type { Milestone, MilestoneCategory } from "@/lib/types";

const CATEGORIES: { label: string; value: MilestoneCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Education", value: "education" },
  { label: "Project", value: "project" },
  { label: "Hackathon", value: "hackathon" },
  { label: "Achievement", value: "achievement" },
  { label: "Cert", value: "certification" },
];

// Timeline — category chips, then reverse-chron entries in a 110px / 1fr grid
// separated by hairlines, each dated by the warm marker dot.
export function TimelineExplorer({ milestones }: { milestones: Milestone[] }) {
  const [filter, setFilter] = useState<MilestoneCategory | "all">("all");

  const shown = useMemo(
    () => milestones.filter((m) => filter === "all" || m.category === filter),
    [milestones, filter],
  );

  return (
    <>
      <div
        className="flex flex-wrap items-center justify-center gap-2 pb-12"
        data-reveal
      >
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
      </div>

      {shown.length ? (
        shown.map((m) => (
          <div
            key={m.id}
            className="grid gap-6 border-t border-hairline py-6 md:[grid-template-columns:110px_1fr]"
            data-reveal
          >
            <div
              className="flex items-start gap-2.5 pt-[3px] font-mono text-fg-50"
              style={{ fontSize: "var(--text-2xs)" }}
            >
              <span className="mt-[5px]">
                <StatusDot size={6} />
              </span>
              <span>{monthYear(m.date)}</span>
            </div>
            <div>
              <div className="mb-1.5 flex flex-wrap items-baseline gap-2.5">
                {m.link_url ? (
                  <a
                    className="ember font-medium"
                    style={{ fontSize: "var(--text-row)" }}
                    href={m.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {m.title}
                  </a>
                ) : (
                  <span
                    className="font-medium"
                    style={{ fontSize: "var(--text-row)" }}
                  >
                    {m.title}
                  </span>
                )}
                <Tag>{m.category === "certification" ? "cert" : m.category}</Tag>
              </div>
              {m.description && (
                <p
                  className="m-0 text-fg-65"
                  style={{
                    fontSize: "var(--text-ui)",
                    lineHeight: "var(--leading-relaxed)",
                  }}
                >
                  {m.description}
                </p>
              )}
            </div>
          </div>
        ))
      ) : (
        <EmptyState
          title={
            filter === "all" ? "No milestones yet" : "Nothing in this category"
          }
          action={
            filter !== "all" ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFilter("all")}
              >
                See the whole record
              </button>
            ) : undefined
          }
        >
          {filter === "all"
            ? "The record builds itself as you go."
            : "No milestones tagged that yet — see the whole record."}
        </EmptyState>
      )}
    </>
  );
}

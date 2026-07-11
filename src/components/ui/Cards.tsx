import Link from "next/link";
import Image from "next/image";
import { Badge, MetricPill, StatusDot, Tag } from "@/components/ui/DataDisplay";
import { metaDate } from "@/lib/data";
import type { Milestone, Post, Project } from "@/lib/types";

// ProjectCard — radial-ember cover (image or glyph fallback), title,
// one-liner, metric pill + tags + status. Lifts on hover (.card-lift).
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-lift block overflow-hidden rounded-lg border border-line bg-surface-raised no-underline"
    >
      <div
        className="grid place-items-center border-b border-line"
        style={{
          height: 132,
          background:
            "radial-gradient(circle at 30% 30%, var(--accent-soft), transparent 60%), var(--surface)",
          position: "relative",
        }}
      >
        {project.cover_image ? (
          <Image
            src={project.cover_image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <span className="font-serif text-[2rem]" style={{ color: "var(--accent)" }}>
            {project.title?.[0] ?? "·"}
          </span>
        )}
      </div>
      <div className="p-4">
        <h4 className="m-0 font-serif text-[1.15rem] font-semibold text-ink">{project.title}</h4>
        {project.summary && (
          <p className="mb-3 mt-1.5 text-[0.9rem] leading-normal text-ink-secondary">
            {project.summary}
          </p>
        )}
        <div className="flex w-full flex-col gap-3">
          {project.metric && (
            <div className="flex">
              <MetricPill>{project.metric}</MetricPill>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {project.tech_stack.slice(0, 2).map((t, i) => (
              <Tag key={t} variant={i === 0 ? "accent" : "plain"}>
                {t}
              </Tag>
            ))}
            <StatusDot status={project.status} className="ml-auto" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// PostRow — dated writing-index row: mono date, title (ember on hover),
// trailing type badge.
export function PostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="postrow flex items-baseline gap-4 border-b border-line py-3 no-underline"
    >
      <span className="w-[88px] flex-none font-mono text-[0.78rem] text-ink-muted">
        {metaDate(post.published_at ?? post.created_at)}
      </span>
      <span className="postrow-title font-medium text-ink">{post.title}</span>
      <span className="ml-auto flex-none">
        <Badge variant="type">{post.type}</Badge>
      </span>
    </Link>
  );
}

// MilestoneRow — timeline entry: ember node with halo + connector line.
export function MilestoneRow({
  milestone,
  last = false,
}: {
  milestone: Pick<Milestone, "title" | "date">;
  last?: boolean;
}) {
  return (
    <div className="flex gap-4 py-3">
      <div className="relative w-3 flex-none">
        <span
          className="absolute"
          style={{
            left: 3,
            top: 6,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--accent)",
            boxShadow: "0 0 0 4px var(--accent-soft)",
          }}
        />
        {!last && (
          <span
            className="absolute"
            style={{ left: 6.5, top: 14, bottom: -14, width: 1.5, background: "var(--border)" }}
          />
        )}
      </div>
      <div>
        <div className="font-mono text-[0.75rem] text-ink-muted">{metaDate(milestone.date)}</div>
        <div className="mt-0.5 font-medium text-ink">{milestone.title}</div>
      </div>
    </div>
  );
}

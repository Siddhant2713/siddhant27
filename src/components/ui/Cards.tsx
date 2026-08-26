import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/DataDisplay";
import { LogoTile } from "@/components/ui/Primitives";
import { ShaderBackdrop } from "@/components/ui/ShaderBackdrop";
import { Icon } from "@/components/ui/Icon";
import { metaDate } from "@/lib/data";
import type { Milestone, Post, Project } from "@/lib/types";

// Each card's media well runs the flow field at its own scale and speed, so a
// grid of them never reads as one repeated texture (Home.dc.html §projects).
const CARD_SHADERS = [
  { iterations: 12, scale: 3, flowSpeed: [0.5, 0.8] },
  { iterations: 10, scale: 4, flowSpeed: [1, 0.2] },
  { iterations: 14, scale: 2.4, flowSpeed: [0.2, 1.1] },
  { iterations: 11, scale: 3.4, flowSpeed: [0.8, 0.6] },
] as const;

// The shader is faded into the well rather than clipped to it.
const CARD_MASK =
  "radial-gradient(ellipse 95% 115% at 50% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0.25) 85%, rgba(0,0,0,0) 100%)";

// ProjectCard — the signature card: 32px outer shell, 6px passe-partout,
// 26px inner media well. Lifts 4px on hover, image scales to 1.06.
export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const shader = CARD_SHADERS[index % CARD_SHADERS.length];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-lift flex flex-col rounded-3xl border border-hairline bg-page p-1.5 no-underline"
      style={{ height: 400 }}
    >
      <div
        className="relative flex-shrink-0 overflow-hidden rounded-2xl border"
        style={{
          height: 200,
          borderColor: "var(--fg-5)",
          background: "var(--fg-5)",
        }}
      >
        {project.cover_image ? (
          <div className="card-zoom absolute inset-0">
            <Image
              src={project.cover_image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: 0.5,
              maskImage: CARD_MASK,
              WebkitMaskImage: CARD_MASK,
            }}
          >
            <ShaderBackdrop
              grayscale
              brightness={3}
              iterations={shader.iterations}
              scale={shader.scale}
              flowSpeed={[shader.flowSpeed[0], shader.flowSpeed[1]]}
            />
          </div>
        )}
        <div
          className="absolute flex items-center justify-center rounded-[10px] border border-hairline bg-page text-fg-70"
          style={{ left: 16, bottom: 16, width: 32, height: 32 }}
        >
          <Icon name="sparkles" size={14} />
        </div>
        {project.role && (
          <span
            className="absolute font-mono text-fg-50"
            style={{ right: 16, top: 14, fontSize: "var(--text-2xs)" }}
          >
            {project.role}
          </span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 px-[18px] pb-4 pt-5">
        <h3
          className="m-0 font-medium text-pretty"
          style={{ fontSize: 17, lineHeight: 1.35 }}
        >
          {project.title}
        </h3>
        {project.summary && (
          <p
            className="m-0 overflow-hidden text-pretty text-fg-65"
            style={{
              fontSize: "var(--text-sm)",
              lineHeight: "var(--leading-relaxed)",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
            }}
          >
            {project.summary}
          </p>
        )}
        <p
          className="mb-0 mt-auto font-mono text-fg-45"
          style={{ fontSize: "var(--text-2xs)" }}
        >
          {[project.role, project.shipped_at ? new Date(project.shipped_at).getFullYear() : null]
            .filter(Boolean)
            .join(", ")}
        </p>
      </div>
    </Link>
  );
}

// PostRow — a writing-index row inside a Panel.
export function PostRow({ post }: { post: Post }) {
  return (
    <li className="contents">
      <Link href={`/writing/${post.slug}`} className="listrow focus-ring no-underline">
        <LogoTile label={post.type} />
        <div className="flex min-w-0 flex-col">
          <span className="listrow-title truncate">{post.title}</span>
          <span
            className="listrow-meta flex items-center gap-2 font-mono"
            style={{ fontSize: "var(--text-2xs)" }}
          >
            <span>{post.type}</span>
            <span style={{ color: "var(--fg-30)" }}>&bull;</span>
            <span>{metaDate(post.published_at ?? post.created_at)}</span>
          </span>
        </div>
      </Link>
    </li>
  );
}

// MilestoneRow — timeline entry: warm node dot + connector.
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
          aria-hidden="true"
          className="absolute"
          style={{
            left: 3,
            top: 7,
            width: 6,
            height: 6,
            borderRadius: "var(--radius-full)",
            background: "var(--accent-warm)",
          }}
        />
        {!last && (
          <span
            aria-hidden="true"
            className="absolute"
            style={{
              left: 5.5,
              top: 15,
              bottom: -14,
              width: 1,
              background: "var(--fg-8)",
            }}
          />
        )}
      </div>
      <div>
        <div
          className="font-mono text-fg-50"
          style={{ fontSize: "var(--text-2xs)" }}
        >
          {metaDate(milestone.date)}
        </div>
        <div
          className="mt-0.5 font-medium"
          style={{ fontSize: "var(--text-ui)" }}
        >
          {milestone.title}
        </div>
      </div>
    </div>
  );
}

export { Badge };

import type { ProjectStatus } from "@/lib/types";

// Tag — mono chip for tech/topic labels. Border-only definition; the palette
// has no brand hue to tint with.
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block rounded-full border border-hairline px-2.5 py-1 font-mono text-fg-65"
      style={{ fontSize: "var(--text-2xs)" }}
    >
      {children}
    </span>
  );
}

// Badge — pill status marker. The editorial states are the one place the CMS
// needs a hue the public palette does not carry.
export function Badge({
  children,
  variant = "type",
}: {
  children: React.ReactNode;
  variant?: "draft" | "published" | "type";
}) {
  const styles: Record<string, React.CSSProperties> = {
    draft: { color: "var(--state-draft)", borderColor: "var(--state-draft)" },
    published: { color: "var(--state-live)", borderColor: "var(--state-live)" },
    type: { color: "var(--fg-65)", borderColor: "var(--fg-8)" },
  };
  return (
    <span
      className="inline-block rounded-full border px-2 py-[3px] font-mono font-medium"
      style={{ fontSize: "var(--text-2xs)", ...styles[variant] }}
    >
      {children}
    </span>
  );
}

const STATUS_COLOR: Record<ProjectStatus, string> = {
  shipped: "var(--state-live)",
  wip: "var(--accent-warm)",
  archived: "var(--fg-30)",
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  wip: "In progress",
  archived: "Archived",
};

// StatusDot — labelled dot for project lifecycle.
export function StatusDot({
  status,
  children,
  className = "",
}: {
  status: ProjectStatus;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-fg-65 ${className}`.trim()}
      style={{ fontSize: "var(--text-2xs)" }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          borderRadius: "var(--radius-full)",
          background: STATUS_COLOR[status],
          flex: "none",
        }}
      />
      {children ?? STATUS_LABEL[status]}
    </span>
  );
}

// Metric pill — mono proof line on cards.
export function MetricPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-hairline px-2.5 py-1 font-mono leading-none text-fg-65"
      style={{ fontSize: "var(--text-2xs)" }}
    >
      {children}
    </span>
  );
}

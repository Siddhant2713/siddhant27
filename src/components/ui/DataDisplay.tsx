import type { ProjectStatus } from "@/lib/types";

// Tag — mono chip for tech/topic labels.
export function Tag({
  children,
  variant = "accent",
}: {
  children: React.ReactNode;
  variant?: "accent" | "plain";
}) {
  return (
    <span
      className="inline-block rounded-sm px-[9px] py-1 font-mono text-[0.72rem]"
      style={
        variant === "accent"
          ? { background: "var(--accent-soft)", color: "var(--accent-strong)" }
          : { background: "var(--surface)", color: "var(--text-secondary)" }
      }
    >
      {children}
    </span>
  );
}

// Badge — pill status marker: draft (neutral), published (green), type (ember).
export function Badge({
  children,
  variant = "type",
}: {
  children: React.ReactNode;
  variant?: "draft" | "published" | "type";
}) {
  const styles: Record<string, React.CSSProperties> = {
    draft: {
      background: "var(--surface)",
      color: "var(--text-muted)",
      border: "1px solid var(--border-strong)",
    },
    published: { background: "var(--success-soft)", color: "var(--success)" },
    type: { background: "var(--accent-soft)", color: "var(--accent-strong)" },
  };
  return (
    <span
      className="inline-block rounded-full px-2 py-[3px] font-mono text-[0.68rem] font-medium"
      style={styles[variant]}
    >
      {children}
    </span>
  );
}

const STATUS_COLOR: Record<ProjectStatus, string> = {
  shipped: "var(--success)",
  wip: "var(--warning)",
  archived: "var(--text-muted)",
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "shipped",
  wip: "in progress",
  archived: "archived",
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
      className={`inline-flex items-center gap-1.5 text-[0.8rem] text-ink-secondary ${className}`.trim()}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: STATUS_COLOR[status],
          flex: "none",
        }}
      />
      {children ?? STATUS_LABEL[status]}
    </span>
  );
}

// Metric pill — mono proof line on cards ("gemma-2b · Q4 · 100% offline").
export function MetricPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-[11px] py-1 font-mono leading-none"
      style={{
        fontSize: "var(--fs-meta)",
        background: "var(--accent-soft)",
        color: "var(--accent-strong)",
      }}
    >
      {children}
    </span>
  );
}

// EmptyState / ErrorBox / Skeleton — every collection view needs all three
// (spec §5.3). Copy is the builder's lowercase voice.

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      className="rounded-lg border border-dashed text-center text-ink-secondary"
      style={{ borderColor: "var(--border-strong)", padding: "var(--sp-7)" }}
    >
      <h4 className="m-0 mb-1.5 font-serif text-[1.2rem] font-semibold text-ink">{title}</h4>
      {children && <p className="m-0 mb-4 text-ink-muted">{children}</p>}
      {action}
    </div>
  );
}

export function ErrorBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className="rounded-md border p-4 text-[0.9rem] leading-relaxed text-ink"
      style={{ borderColor: "var(--danger)", background: "var(--danger-soft)" }}
    >
      {children}
    </div>
  );
}

export function Skeleton({
  width = "100%",
  height = 14,
  radius,
  className = "",
}: {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  className?: string;
}) {
  return (
    <div
      className={`skeleton ${className}`.trim()}
      style={{ width, height, ...(radius !== undefined ? { borderRadius: radius } : {}) }}
    />
  );
}

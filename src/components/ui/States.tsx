// EmptyState / ErrorBox / Skeleton — every collection view needs all three
// (spec §5.3). Copy is sentence case, first person, no superlatives.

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
      className="rounded-3xl border border-dashed text-center text-fg-65"
      style={{ borderColor: "var(--fg-15)", padding: "var(--space-8)" }}
    >
      <h4 className="m-0 mb-1.5 font-serif text-[1.25rem] font-medium text-fg">{title}</h4>
      {children && <p className="m-0 mb-4 text-fg-45">{children}</p>}
      {action}
    </div>
  );
}

export function ErrorBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className="rounded-md border p-4 text-[0.9rem] leading-relaxed text-fg"
      style={{ borderColor: "var(--state-danger)", background: "var(--fg-5)" }}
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

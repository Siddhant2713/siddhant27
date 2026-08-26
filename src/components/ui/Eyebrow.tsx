// Mono micro-label opened by the warm status dot. Sentence case — the system
// never uses all-caps (design/design-system/readme.md §Content fundamentals).
export function Eyebrow({
  children,
  className = "",
  dot = true,
}: {
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 font-mono text-fg-50 ${className}`.trim()}
      style={{ fontSize: "var(--text-2xs)" }}
    >
      {dot && <EyebrowDot />}
      {children}
    </div>
  );
}

export function EyebrowDot({ size = 7 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: "var(--radius-full)",
        background: "var(--accent-warm)",
        flex: "none",
      }}
    />
  );
}

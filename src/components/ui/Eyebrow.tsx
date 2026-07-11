// Signature motif (§4.6): mono uppercase micro-label opened by a 7px ember
// dot with an accent-soft halo. Opens every content section; reused as the
// timeline node dot.
export function Eyebrow({
  children,
  className = "",
  pulse = false,
}: {
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-muted ${className}`}
    >
      <EyebrowDot pulse={pulse} />
      {children}
    </div>
  );
}

export function EyebrowDot({ pulse = false }: { pulse?: boolean }) {
  return (
    <span
      className={pulse ? "sid-pulse-dot" : undefined}
      style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "var(--accent)",
        boxShadow: "0 0 0 4px var(--accent-soft)",
        flex: "none",
      }}
    />
  );
}

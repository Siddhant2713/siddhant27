// The brand lockup: Sacramento "siddhant" + two-tone Fraunces-900 "27."
// (2 ember · 7 ink · dot ember). tile renders the favicon/avatar square.
// Type-only mark — never recolor the name or add effects.

export function Mark27({ size = 15 }: { size?: number }) {
  return (
    <span
      className="font-serif"
      style={{ fontWeight: 900, letterSpacing: "-0.04em", fontSize: size, lineHeight: 1 }}
    >
      <span style={{ color: "var(--accent)" }}>2</span>
      <span style={{ color: "var(--text)" }}>7</span>
      <span style={{ color: "var(--accent)" }}>.</span>
    </span>
  );
}

export function Signature({
  nameSize = 30,
  markSize = 15,
  animate = false,
}: {
  nameSize?: number;
  markSize?: number;
  animate?: boolean;
}) {
  return (
    <span className="inline-flex items-baseline gap-0.5">
      <span
        className={animate ? "sid-logo-name" : undefined}
        style={{
          fontFamily: "var(--script)",
          color: "var(--text)",
          fontSize: nameSize,
          lineHeight: 1,
          paddingRight: 9,
        }}
      >
        siddhant
      </span>
      <span
        className={animate ? "sid-logo-num" : undefined}
        style={{
          fontFamily: "var(--serif)",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          fontSize: markSize,
          lineHeight: 1,
        }}
      >
        <span style={{ color: "var(--accent)" }}>2</span>
        <span style={{ color: "var(--text)" }}>7</span>
        <span className={animate ? "sid-logo-dot" : undefined} style={{ color: "var(--accent)" }}>
          .
        </span>
      </span>
    </span>
  );
}

// The 27. tile (favicon / avatar / 404): charcoal tile, ember 2, cream 7.
export function Tile27({ size = 52 }: { size?: number }) {
  return (
    <span
      className="grid place-items-center"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: "var(--text)",
      }}
    >
      <span
        className="font-serif"
        style={{
          fontWeight: 900,
          fontSize: size * 0.42,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: "var(--accent)" }}>2</span>
        <span style={{ color: "var(--bg)" }}>7</span>
        <span style={{ color: "var(--accent)" }}>.</span>
      </span>
    </span>
  );
}

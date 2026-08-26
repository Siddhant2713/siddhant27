// No logo exists for this system: where a mark would go, the name is set in
// Fraunces (design/design-system/readme.md §No logo exists). Type-only —
// never recolour it or add effects.

export function Signature({ size = 24 }: { size?: number }) {
  return (
    <span
      className="font-serif font-medium"
      style={{
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "var(--tracking-tight)",
      }}
    >
      Siddhant
    </span>
  );
}

// The avatar/404 tile: an inverted square carrying the initial.
export function NameTile({ size = 52 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid place-items-center"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: "var(--foreground)",
        color: "var(--background)",
      }}
    >
      <span
        className="font-serif font-medium"
        style={{
          fontSize: size * 0.44,
          letterSpacing: "var(--tracking-tight)",
          lineHeight: 1,
        }}
      >
        S
      </span>
    </span>
  );
}

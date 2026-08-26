import type { ReactNode } from "react";

// The signature card: a 32px-radius outer shell in --background with a 1px
// hairline, 6px of padding, then a 26px-radius inner surface — a visible
// passe-partout band around media.
export function FramedCard({
  children,
  className = "",
  innerClassName = "",
  style,
  innerStyle,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
}) {
  return (
    <div className={`framed ${className}`.trim()} style={style}>
      <div className={`framed-inner ${innerClassName}`.trim()} style={innerStyle}>
        {children}
      </div>
    </div>
  );
}

// Tinted 32px-radius container that groups rows.
export function Panel({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`panel ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

// 64px row: leading tile + title + meta. Becomes a link when href is given.
export function ListRow({
  leading,
  title,
  meta,
  href,
  trailing,
  className = "",
}: {
  leading?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  href?: string;
  trailing?: ReactNode;
  className?: string;
}) {
  const body = (
    <>
      {leading}
      <div className="flex min-w-0 flex-col">
        <span className="listrow-title truncate">{title}</span>
        {meta && <span className="listrow-meta">{meta}</span>}
      </div>
      {trailing && <span className="ml-auto flex-none">{trailing}</span>}
    </>
  );

  if (href) {
    return (
      <li className="contents">
        <a href={href} className={`listrow focus-ring ${className}`.trim()}>
          {body}
        </a>
      </li>
    );
  }
  return <li className={`listrow ${className}`.trim()}>{body}</li>;
}

// Centred serif headline + lead paragraph that opens a section. The serif
// appears only here and on page headlines — never in body copy or UI.
export function SectionHeading({
  as: Tag = "h2",
  title,
  lead,
  size = "lg",
  align = "center",
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  title: ReactNode;
  lead?: ReactNode;
  size?: "xl" | "lg" | "md";
  align?: "center" | "start";
  className?: string;
}) {
  const sizes = {
    xl: "var(--text-display-xl)",
    lg: "var(--text-display-lg)",
    md: "var(--text-display-md)",
  };
  return (
    <div
      className={`flex flex-col gap-5 ${align === "center" ? "items-center text-center" : "items-start text-left"} ${className}`.trim()}
    >
      <Tag
        className="m-0 font-serif font-medium"
        style={{
          fontSize: `clamp(2.25rem, 6vw, ${sizes[size]})`,
          lineHeight: "var(--leading-tight)",
        }}
      >
        {title}
      </Tag>
      {lead && (
        <p
          className="m-0 max-w-[33ch] text-fg-65"
          style={{
            fontSize: "var(--text-lead)",
            lineHeight: "var(--leading-normal)",
          }}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

// 48px tile holding a mark, or the label's initial.
export function LogoTile({
  label = "",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`logotile ${className}`.trim()}>
      {label.charAt(0).toUpperCase()}
    </span>
  );
}

// The one repeating texture: a 10px dot grid used as a placeholder surface.
export function DottedPattern({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div aria-hidden="true" className={`dotted ${className}`.trim()} style={style} />
  );
}

// Pill-shaped tag.
export function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`chip ${className}`.trim()}>{children}</span>;
}

// The mono meta line: role · date, with the separator at --fg-30.
export function MetaLine({
  parts,
  className = "",
}: {
  parts: ReactNode[];
  className?: string;
}) {
  const shown = parts.filter(Boolean);
  return (
    <div
      className={`flex flex-wrap items-center gap-3 font-mono text-fg-50 ${className}`.trim()}
      style={{ fontSize: "var(--text-2xs)" }}
    >
      {shown.map((part, i) => (
        <span key={i} className="contents">
          {i > 0 && <span style={{ color: "var(--fg-30)" }}>&bull;</span>}
          <span>{part}</span>
        </span>
      ))}
    </div>
  );
}

// Status dot in the single warm accent — the only place a hue appears in the
// public palette besides the focus ring.
export function StatusDot({ size = 7 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: "var(--radius-full)",
        background: "var(--accent-warm)",
        flexShrink: 0,
      }}
    />
  );
}

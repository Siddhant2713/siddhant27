import Image from "next/image";
import type { MDXComponents } from "mdx/types";

// MDX component map — every custom element available inside article bodies.
// IMPORTANT: everything here must stay a server component (no "use client").
// That invariant is what lets the admin preview route render the identical
// tree with renderToStaticMarkup; interactivity (copy buttons) is delegated
// to CodeCopyListener via [data-copy-code].

// ---- Callout (§5.3): info/note (ember), warn (amber), danger ----
const CALLOUT = {
  note: {
    bg: "var(--fg-5)",
    rule: "var(--foreground)",
    label: "var(--foreground)",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </>
    ),
  },
  info: {
    bg: "var(--fg-5)",
    rule: "var(--foreground)",
    label: "var(--foreground)",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </>
    ),
  },
  warn: {
    bg: "color-mix(in oklab, var(--state-draft) 12%, var(--background))",
    rule: "var(--state-draft)",
    label: "var(--state-draft)",
    icon: (
      <>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
  },
  danger: {
    bg: "var(--fg-5)",
    rule: "var(--state-danger)",
    label: "var(--state-danger)",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M15 9l-6 6M9 9l6 6" />
      </>
    ),
  },
} as const;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof CALLOUT;
  title?: string;
  children: React.ReactNode;
}) {
  const v = CALLOUT[type] ?? CALLOUT.note;
  return (
    <aside
      className="callout"
      style={{
        display: "flex",
        gap: 14,
        margin: "28px 0",
        padding: "16px 18px",
        background: v.bg,
        borderLeft: `3px solid ${v.rule}`,
        borderRadius: "0 var(--radius-md) var(--radius-md) 0",
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke={v.label}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ flex: "none", marginTop: 2 }}
        aria-hidden="true"
      >
        {v.icon}
      </svg>
      <div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-2xs)",
            letterSpacing: "var(--tracking-tight)",
            color: v.label,
            marginBottom: 4,
          }}
        >
          {title ?? type}
        </div>
        <div
          style={{
            fontSize: "var(--text-sm)",
            color: "var(--fg-65)",
            lineHeight: "var(--leading-relaxed)",
          }}
        >
          {children}
        </div>
      </div>
    </aside>
  );
}

// ---- Figure (§4): reserved aspect box + mono caption ----
export function Figure({
  src,
  alt,
  caption,
  aspect = "16/9",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
}) {
  return (
    <figure className="fig">
      <div className="fig-media" style={{ aspectRatio: aspect }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 68ch, 100vw" className="object-cover" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ---- DiagramBlock (§3.1): framed, horizontally scrollable diagram ----
// Wrap a ```mermaid block (compiled to static SVG at publish) or inline SVG.
export function DiagramBlock({
  caption,
  children,
}: {
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="fig" style={{ margin: "28px 0" }}>
      <div
        style={{
          border: "1px solid var(--fg-8)",
          borderRadius: "var(--radius-lg)",
          background: "var(--background)",
          boxShadow: "var(--shadow-card)",
          padding: "24px 22px",
        }}
      >
        <div style={{ overflowX: "auto" }}>{children}</div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ---- Metric (§5.5): mono proof pill ----
export function Metric({ value, children }: { value?: string; children?: React.ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-2xs)",
        background: "var(--fg-5)",
        color: "var(--foreground)",
        borderRadius: "var(--radius-full)",
        padding: "5px 12px",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      {value ?? children}
    </span>
  );
}

// ---- code blocks: warm header (dots · lang · copy) around pretty-code ----
function Pre({
  children,
  ...props
}: React.HTMLAttributes<HTMLPreElement> & { "data-language"?: string }) {
  const lang = props["data-language"] ?? "code";
  return (
    <div className="codewrap">
      <div className="code-head">
        <span className="code-dot" style={{ background: "var(--state-danger)" }} />
        <span className="code-dot" style={{ background: "var(--state-draft)" }} />
        <span className="code-dot" style={{ background: "var(--state-live)" }} />
        <span style={{ marginLeft: 6, opacity: 0.8 }}>{lang}</span>
        <button className="copybtn" type="button" data-copy-code aria-label="Copy code">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V5a2 2 0 0 1 2-2h10" />
          </svg>
          <span data-copy-label>copy</span>
        </button>
      </div>
      <pre {...props}>{children}</pre>
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  Figure,
  Callout,
  DiagramBlock,
  Metric,
  pre: Pre,
};

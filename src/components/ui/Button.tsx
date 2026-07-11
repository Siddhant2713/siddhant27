import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

// Design-system Button (hover/press live in globals.css so this stays a
// server component). Renders a Link when href is given.
export function Button({
  variant = "primary",
  size = "md",
  href,
  external = false,
  className = "",
  children,
  ...rest
}: {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `btn btn-${variant}${size !== "md" ? ` btn-${size}` : ""} ${className}`.trim();
  if (href) {
    if (external) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

// "all projects →" style link with a nudging arrow.
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`arrowlink ${className}`.trim()}>
      {children}
      <span className="arr">→</span>
    </Link>
  );
}

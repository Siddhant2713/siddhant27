"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
  sub?: boolean;
}

// Sticky table of contents with a scroll-tracked ember active rule.
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!headings.length) return;

    const onScroll = () => {
      // active = last heading above the 100px line under the sticky header
      let current = headings[0].id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 110) current = h.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (!items.length) return null;

  return (
    <nav style={{ borderLeft: "2px solid var(--border)" }}>
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={`toclink${it.sub ? " sub" : ""}${it.id === active ? " active" : ""}`}
        >
          {it.label}
        </a>
      ))}
    </nav>
  );
}

// Mobile disclosure variant (< lg) shown above the article body.
export function TocMobile({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <details className="mb-7 rounded-md border border-line bg-surface-raised lg:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 px-3.5 py-3 font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-ink-muted">
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)" }} />
        contents
      </summary>
      <div className="px-3.5 pb-3 pt-1">
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} className={`toclink${it.sub ? " sub" : ""}`}>
            {it.label}
          </a>
        ))}
      </div>
    </details>
  );
}

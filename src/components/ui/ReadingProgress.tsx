"use client";

import { useEffect, useRef } from "react";

// 2px ember reading-progress bar under the header hairline (article pages).
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      if (bar.current) bar.current.style.width = `${pct}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ height: 2, background: "transparent" }}>
      <div
        ref={bar}
        style={{ height: 2, width: "0%", background: "var(--accent)", transition: "width 80ms linear" }}
      />
    </div>
  );
}

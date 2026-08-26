"use client";

import { useEffect } from "react";

// Trailing ring + dot that morphs onto interactive targets. Fine pointers
// only — touch and coarse pointers keep the native cursor, and so does anyone
// who asked for reduced motion.
export function CustomCursor() {
  useEffect(() => {
    if (!window.matchMedia?.("(pointer: fine)").matches) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const RING = 34;
    const DOT = 6;

    const style = document.createElement("style");
    style.textContent = `
      @media (pointer: fine){html,body,a,button,[role="button"],[data-cursor]{cursor:none !important}}
      .ds-cursor{position:fixed;top:0;left:0;pointer-events:none;z-index:9999;will-change:transform;opacity:0;transition:opacity var(--dur-quick) var(--ease-out-quint)}
      .ds-cursor--on{opacity:1}
      .ds-cursor-ring{border:1px solid var(--fg-30);border-radius:var(--radius-full);transition:width var(--dur-base) var(--ease-out-quint),height var(--dur-base) var(--ease-out-quint),border-radius var(--dur-base) var(--ease-out-quint),background-color var(--dur-base) var(--ease-out-quint)}
      .ds-cursor-dot{background:var(--foreground);border-radius:var(--radius-full)}
    `;
    document.head.appendChild(style);

    const ring = document.createElement("div");
    ring.className = "ds-cursor ds-cursor-ring";
    Object.assign(ring.style, { width: `${RING}px`, height: `${RING}px` });
    const dot = document.createElement("div");
    dot.className = "ds-cursor ds-cursor-dot";
    Object.assign(dot.style, { width: `${DOT}px`, height: `${DOT}px` });
    document.body.append(ring, dot);

    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;
    let target: HTMLElement | null = null;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      ring.classList.add("ds-cursor--on");
      dot.classList.add("ds-cursor--on");
      const el = (e.target as HTMLElement)?.closest?.(
        'a,button,[role="button"],[data-cursor]',
      ) as HTMLElement | null;
      target = el;
    };
    const onLeave = () => {
      ring.classList.remove("ds-cursor--on");
      dot.classList.remove("ds-cursor--on");
    };

    const tick = () => {
      // the ring trails, the dot tracks exactly
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;

      let w = RING,
        h = RING,
        radius = "9999px",
        bg = "transparent";
      let cx = rx,
        cy = ry;

      if (target) {
        const r = target.getBoundingClientRect();
        w = r.width + 12;
        h = r.height + 12;
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
        radius = `${Math.min(20, parseFloat(getComputedStyle(target).borderRadius) || 12) + 6}px`;
        bg = "var(--fg-4)";
      }

      ring.style.width = `${w}px`;
      ring.style.height = `${h}px`;
      ring.style.borderRadius = radius;
      ring.style.backgroundColor = bg;
      ring.style.transform = `translate3d(${cx - w / 2}px, ${cy - h / 2}px, 0)`;
      dot.style.transform = `translate3d(${mx - DOT / 2}px, ${my - DOT / 2}px, 0)`;
      dot.style.opacity = target ? "0" : "";

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      ring.remove();
      dot.remove();
      style.remove();
    };
  }, []);

  return null;
}

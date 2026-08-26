"use client";

import { useRef, useState } from "react";

// Two-image crossfade portrait that leans slightly toward the cursor. The
// magnetic offset is capped at 14px so it reads as weight, not as a gimmick.
export function PortraitMorph({
  src,
  hoverSrc,
  alt = "",
  magnetic = true,
}: {
  src: string;
  hoverSrc?: string;
  alt?: string;
  magnetic?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 14;
    setOffset({
      x: Math.max(-max, Math.min(max, dx * 0.08)),
      y: Math.max(-max, Math.min(max, dy * 0.08)),
    });
  };

  const img: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "opacity var(--dur-swap) var(--ease-out-quint)",
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setOffset({ x: 0, y: 0 });
      }}
      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: -16,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hover ? 1.04 : 1})`,
          transition: "transform var(--dur-collapse) var(--ease-out-quint)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ ...img, opacity: hover ? 0 : 1 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hoverSrc || src}
          alt=""
          aria-hidden="true"
          style={{ ...img, opacity: hover ? 1 : 0 }}
        />
      </div>
    </div>
  );
}

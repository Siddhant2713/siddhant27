"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DottedPattern } from "@/components/ui/Primitives";
import type { Project } from "@/lib/types";

// The card spread (Projects.dc.html §deck): cards stack fanned at rest and
// spread apart when the deck is hovered; hovering one card lifts it, squares
// it up and shrinks its neighbours.
//
// Geometry is taken from the prototype verbatim:
//   collapsed  x = d·18   y = |d|·11   rot = d·5
//   spread     x = d·gap  y = |d|·5    rot = d·2
//   lifted     y -= 24    rot = 0      scale = tight ? 1.02 : 1.04
// where d is the card's offset from the middle and gap is clamped to the
// room actually available, so the deck never overflows its container.

const CARD_W = 258;
const CARD_H = 356;
const SPREAD_GAP = 152; // prototype default
const MIN_GAP = 56;

const ICONS = ["bot", "wand", "layers", "lineChart", "compass", "sparkles"];

export function ProjectDeck({ projects }: { projects: Project[] }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const [deckW, setDeckW] = useState(0);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  const measure = useCallback(() => {
    const el = deckRef.current;
    if (!el) return;
    const w = Math.round(el.getBoundingClientRect().width);
    setDeckW((prev) => (w && w !== prev ? w : prev));
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (deckRef.current) ro.observe(deckRef.current);
    return () => ro.disconnect();
  }, [measure]);

  const n = projects.length;
  if (!n) return null;

  const room = deckW ? deckW - CARD_W - 16 : 0;
  const maxGap = room > 0 && n > 1 ? room / (n - 1) : 96;
  const gap = Math.max(MIN_GAP, Math.min(SPREAD_GAP, maxGap));
  const mid = (n - 1) / 2;
  const tight = gap < 120;

  return (
    <div className="flex flex-col items-center gap-6" data-reveal>
      <div
        ref={deckRef}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => {
          setOpen(false);
          setHover(null);
        }}
        className="relative flex w-full items-center justify-center"
        style={{ height: 480 }}
      >
        {projects.map((p, i) => {
          const d = i - mid;
          const lifted = hover === i;
          const x = open ? d * gap : d * 18;
          const y =
            (open ? Math.abs(d) * 5 : Math.abs(d) * 11) + (lifted ? -24 : 0);
          const rot = lifted ? 0 : open ? d * 2 : d * 5;
          const scale = lifted
            ? tight
              ? 1.02
              : 1.04
            : open && hover !== null
              ? 0.98
              : 1;

          return (
            <Link
              key={p.id}
              href={`/projects/${p.slug}`}
              data-cursor
              onMouseEnter={() => {
                setHover(i);
                setOpen(true);
              }}
              onMouseLeave={() => setHover((h) => (h === i ? null : h))}
              onFocus={() => {
                setHover(i);
                setOpen(true);
              }}
              onBlur={() => setHover((h) => (h === i ? null : h))}
              className="focus-ring absolute no-underline"
              style={{
                width: CARD_W,
                height: CARD_H,
                borderRadius: 32,
                transformOrigin: "center bottom",
                transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
                transition:
                  "transform 450ms var(--ease-out-quint), box-shadow var(--dur-base) var(--ease-out-quint)",
                zIndex: lifted ? 50 : i + 1,
                boxShadow: lifted
                  ? "var(--shadow-card-hover)"
                  : "var(--shadow-card)",
              }}
            >
              <div className="flex h-full w-full flex-col rounded-3xl border border-hairline bg-page p-1.5">
                <div
                  className="relative flex flex-shrink-0 items-end overflow-hidden rounded-2xl border p-4"
                  style={{
                    height: 170,
                    borderColor: "var(--fg-5)",
                    background: "var(--fg-5)",
                  }}
                >
                  <DottedPattern className="absolute inset-0 opacity-50" />
                  <span
                    className="absolute font-mono"
                    style={{
                      top: 14,
                      right: 16,
                      fontSize: "var(--text-2xs)",
                      color: "var(--fg-30)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div
                    className="relative flex items-center justify-center rounded-[10px] border border-hairline bg-page text-fg-70"
                    style={{ width: 32, height: 32 }}
                  >
                    <Icon name={ICONS[i % ICONS.length]} size={14} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-2 px-4 pb-3.5 pt-[18px]">
                  {p.role && (
                    <span
                      className="font-mono text-fg-50"
                      style={{ fontSize: "var(--text-2xs)" }}
                    >
                      {p.role}
                    </span>
                  )}
                  <h3
                    className="m-0 font-medium text-pretty"
                    style={{ fontSize: 15, lineHeight: 1.35 }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mb-0 mt-auto font-mono text-fg-45"
                    style={{ fontSize: "var(--text-2xs)" }}
                  >
                    {[
                      p.role,
                      p.shipped_at ? new Date(p.shipped_at).getFullYear() : null,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <p
        className="m-0 font-mono text-fg-45"
        style={{ fontSize: "var(--text-2xs)" }}
      >
        Hover the deck to spread it
      </p>
    </div>
  );
}

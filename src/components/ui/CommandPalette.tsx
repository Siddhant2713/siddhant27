"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export interface CmdItem {
  label: string;
  kind: string;
  href: string;
}
export interface CmdGroup {
  label: string;
  items: CmdItem[];
}

// ⌘K — global palette. Fuzzy (subsequence) filter, grouped results,
// keyboard-first. Opens on ⌘/ctrl+K or a "cmdk:open" event. The panel blurs
// in and out rather than sliding, per the system's crossfade rule.
export function CommandPalette({ groups }: { groups: CmdGroup[] }) {
  const [open, setOpen] = useState(false);
  // mounted stays true through the exit animation so the dismiss can play out
  // instead of the panel just vanishing.
  const [mounted, setMounted] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  useEffect(() => {
    // reset the query on every open so it always starts fresh
    const doOpen = () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setQ("");
      setSel(0);
      setMounted(true);
      setOpen(true);
    };
    const doClose = () => {
      setOpen(false);
      // keep the panel mounted through the exit animation so the dismiss can
      // play out instead of the panel just vanishing
      if (closeTimer.current) clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => setMounted(false), 200);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        doOpen();
      }
      if (e.key === "Escape") doClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", doOpen);
    window.addEventListener("cmdk:close", doClose);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", doOpen);
      window.removeEventListener("cmdk:close", doClose);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const close = () => window.dispatchEvent(new CustomEvent("cmdk:close"));

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!mounted) return null;

  // fuzzy: every char of the query must appear in order
  const fuzzy = (label: string, query: string) => {
    if (!query) return true;
    const l = label.toLowerCase();
    let i = 0;
    for (const c of query.toLowerCase()) {
      i = l.indexOf(c, i);
      if (i === -1) return false;
      i++;
    }
    return true;
  };

  const flat: CmdItem[] = [];
  const visible = groups
    .map((g) => {
      const items = g.items.filter((it) => fuzzy(it.label, q));
      items.forEach((it) => flat.push(it));
      return { ...g, items };
    })
    .filter((g) => g.items.length);

  const go = (item: CmdItem) => {
    close();
    router.push(item.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, flat.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    }
    if (e.key === "Enter" && flat[sel]) go(flat[sel]);
  };

  let idx = -1;
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && close()}
      data-state={open ? "open" : "closing"}
      className="cmdk-backdrop fixed inset-0 z-[70] flex items-start justify-center pt-[14vh]"
      style={{ background: "color-mix(in srgb, var(--foreground) 25%, transparent)" }}
    >
      <div
        onKeyDown={onKeyDown}
        role="dialog"
        aria-label="Search"
        data-state={open ? "open" : "closing"}
        className="cmdk-panel overflow-hidden rounded-3xl border border-hairline bg-page"
        style={{
          width: "min(560px, 92vw)",
          boxShadow: "var(--shadow-card-hover)",
        }}
      >
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          placeholder="Search"
          className="w-full border-0 border-b border-hairline bg-transparent px-5 py-4 font-sans outline-none placeholder:text-fg-45"
          style={{
            fontSize: "var(--text-ui)",
            letterSpacing: "var(--tracking-tight)",
          }}
        />
        <div className="max-h-[50vh] overflow-auto p-1.5">
          {visible.map((g) => (
            <div key={g.label}>
              <div
                className="px-3.5 pb-1 pt-2.5 font-mono text-fg-45"
                style={{ fontSize: "var(--text-2xs)" }}
              >
                {g.label}
              </div>
              {g.items.map((it) => {
                idx++;
                const active = idx === sel;
                const flatIndex = idx;
                return (
                  <div
                    key={`${g.label}-${it.label}`}
                    onMouseEnter={() => setSel(flatIndex)}
                    onClick={() => go(it)}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5"
                    style={{
                      fontSize: "var(--text-sm)",
                      background: active ? "var(--fg-5)" : "transparent",
                      boxShadow: active ? "0 0 0 1px var(--fg-8)" : "none",
                    }}
                  >
                    {it.label}
                    <span
                      className="ml-auto font-mono text-fg-45"
                      style={{ fontSize: "var(--text-2xs)" }}
                    >
                      {it.kind}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
          {!visible.length && (
            <div
              className="p-3.5 text-fg-45"
              style={{ fontSize: "var(--text-sm)" }}
            >
              No matches.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

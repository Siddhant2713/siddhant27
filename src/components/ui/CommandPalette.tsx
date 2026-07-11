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

// ⌘K — global glass palette. Fuzzy (subsequence) filter, grouped results,
// keyboard-first, ember active row. Opens on ⌘/ctrl+K or a "cmdk:open" event.
export function CommandPalette({ groups }: { groups: CmdGroup[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    // reset the query on every open so it always starts fresh
    const doOpen = () => {
      setQ("");
      setSel(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (o) return false;
          setQ("");
          setSel(0);
          return true;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", doOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", doOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  // fuzzy: every char of the query must appear in order
  const fuzzy = (label: string, query: string) => {
    const l = label.toLowerCase();
    let i = 0;
    for (const c of query.toLowerCase().replace(/\s/g, "")) {
      i = l.indexOf(c, i);
      if (i === -1) return false;
      i++;
    }
    return true;
  };

  const flat: CmdItem[] = [];
  const rendered = groups
    .map((g) => {
      const items = g.items.filter((it) => fuzzy(it.label, q));
      items.forEach((it) => flat.push(it));
      return { ...g, items };
    })
    .filter((g) => g.items.length);

  const go = (item: CmdItem) => {
    setOpen(false);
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
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[14vh]"
      style={{
        background: "rgba(20,17,13,0.35)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
      }}
    >
      <div
        onKeyDown={onKeyDown}
        role="dialog"
        aria-label="Search"
        className="overflow-hidden rounded-lg shadow-e3"
        style={{
          width: "min(560px, 92vw)",
          background: "var(--glass-bg)",
          backdropFilter: "blur(20px) saturate(140%)",
          WebkitBackdropFilter: "blur(20px) saturate(140%)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          placeholder="search siddhant · 27 —"
          className="w-full border-0 border-b border-line bg-transparent px-[18px] py-4 font-sans text-base text-ink outline-none placeholder:text-ink-muted"
        />
        <div className="max-h-[50vh] overflow-auto pb-1.5">
          {rendered.map((g) => (
            <div key={g.label}>
              <div className="px-[18px] pb-1 pt-2.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">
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
                    className="flex cursor-pointer items-center gap-3 px-[18px] py-2.5 text-[0.9rem]"
                    style={{
                      background: active ? "var(--accent-soft)" : "transparent",
                      color: active ? "var(--accent-strong)" : "var(--text)",
                    }}
                  >
                    {it.label}
                    <span className="ml-auto rounded-sm bg-surface px-[9px] py-1 font-mono text-[0.72rem] text-ink-secondary">
                      {it.kind}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
          {!rendered.length && (
            <div className="p-[18px] text-[0.9rem] text-ink-muted">no matches.</div>
          )}
        </div>
      </div>
    </div>
  );
}

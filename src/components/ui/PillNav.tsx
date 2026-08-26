"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "Timeline", href: "/timeline" },
  { label: "About", href: "/about" },
];

// The only fixed element besides the site frame: a centred pill floating 24px
// from the top, with a sliding active indicator (the one spring in the system)
// and the theme toggle. Below 850px the links collapse behind a menu button.
export function PillNav() {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);
  const [open, setOpen] = useState(false);

  const activeIndex = NAV.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );

  useLayoutEffect(() => {
    const list = listRef.current;
    const el = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    if (!list || !el) {
      setPill(null);
      return;
    }
    const lr = list.getBoundingClientRect();
    const ir = el.getBoundingClientRect();
    setPill({ x: ir.left - lr.left, width: ir.width });
  }, [activeIndex]);

  return (
    <nav
      aria-label="Primary"
      className="fixed left-1/2 z-50 -translate-x-1/2"
      style={{ top: "var(--nav-offset)" }}
    >
      <div className="pillnav">
        <ul
          ref={listRef}
          className="relative m-0 hidden list-none items-center gap-1 p-0 min-[850px]:flex"
        >
          {pill && (
            <span
              aria-hidden="true"
              className="pillnav-indicator"
              style={{
                transform: `translateX(${pill.x}px)`,
                width: pill.width,
              }}
            />
          )}
          {NAV.map((item, index) => (
            <li
              key={item.href}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="relative"
            >
              <Link
                href={item.href}
                className="pillnav-link focus-ring"
                aria-current={index === activeIndex ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="pillnav-link focus-ring min-[850px]:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "x" : "menu"} size={16} />
        </button>

        <button
          type="button"
          className="pillnav-link focus-ring"
          aria-label="Search (⌘K)"
          title="Search (⌘K)"
          onClick={() => window.dispatchEvent(new CustomEvent("cmdk:open"))}
        >
          <Icon name="search" size={16} />
        </button>

        <ThemeToggle className="icobtn icobtn-round" size={32} />
      </div>

      {open && (
        <div
          data-state="open"
          className="mobilesheet absolute left-1/2 top-full mt-2 flex w-[min(280px,80vw)] -translate-x-1/2 flex-col gap-1 rounded-3xl border border-hairline bg-page p-2 shadow-card min-[850px]:hidden"
        >
          {NAV.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="pillnav-link focus-ring justify-start"
              aria-current={index === activeIndex ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

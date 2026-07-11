"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Signature } from "@/components/ui/Signature";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Icon } from "@/components/ui/Icon";

const NAV = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "writing", href: "/writing" },
  { label: "timeline", href: "/timeline" },
  { label: "about", href: "/about" },
];

// Glass sticky header: lockup left · nav · ⌘K + theme right. Article pages
// pass showProgress to mount the reading-progress bar under the hairline.
// Below md the links collapse into a glass sheet behind a menu button.
export function Header({ progressSlot }: { progressSlot?: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("cmdk:open"));
  };

  return (
    <header className="glass sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex max-w-(--content-max) items-center gap-6 px-6 py-3">
        <Link href="/" className="inline-flex items-baseline no-underline">
          <Signature animate />
        </Link>
        <nav className="ml-auto hidden items-center gap-5 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="navlink"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 max-md:ml-auto">
          <button
            type="button"
            className="icobtn"
            aria-label="Search (⌘K)"
            title="Search (⌘K)"
            onClick={openPalette}
          >
            <Icon name="search" size={18} />
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="icobtn md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "x" : "menu"} size={18} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="glass flex flex-col gap-1 border-t border-line px-6 py-4 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="navlink py-2 text-base"
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
      {progressSlot}
    </header>
  );
}

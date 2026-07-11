"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { signOut } from "@/app/(admin)/admin/actions";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  exact?: boolean;
  countKey?: "posts" | "projects" | "milestones";
}

const NAV: { group: string; items: NavItem[] }[] = [
  { group: "content", items: [
    { label: "dashboard", href: "/admin", icon: "dashboard", exact: true },
    { label: "posts", href: "/admin/posts", icon: "file", countKey: "posts" },
    { label: "projects", href: "/admin/projects", icon: "box", countKey: "projects" },
    { label: "milestones", href: "/admin/milestones", icon: "calendar", countKey: "milestones" },
  ]},
  { group: "library", items: [
    { label: "media", href: "/admin/media", icon: "image" },
    { label: "taxonomy", href: "/admin/taxonomy", icon: "tag" },
  ]},
  { group: "system", items: [
    { label: "settings", href: "/admin/settings", icon: "settings" },
  ]},
];

// Sidebar: 27. tile + script brand, grouped nav with counts, theme/sign-out
// footer. Collapses to a 68px icon rail (button or < lg via CSS).
export function AdminSidebar({
  counts,
}: {
  counts: { posts: number; projects: number; milestones: number };
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`adm-sidebar${collapsed ? " is-collapsed" : ""} sticky top-0 flex h-screen flex-none flex-col border-r border-line bg-surface`}
      style={{ width: collapsed ? 68 : 236, transition: "width var(--dur-base) var(--ease)" }}
    >
      <div className="flex items-center gap-[11px] px-4 pb-2.5 pt-4">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          title="Toggle sidebar"
          className="flex-none cursor-pointer border-0 bg-transparent p-0"
        >
          <span
            className="flex items-center justify-center"
            style={{
              width: 32,
              height: 32,
              borderRadius: "var(--r-md)",
              background: "var(--text)",
            }}
          >
            <span
              className="whitespace-nowrap font-serif"
              style={{ fontWeight: 900, fontSize: 13, letterSpacing: "-0.03em", lineHeight: 1 }}
            >
              <span style={{ color: "var(--accent)" }}>2</span>
              <span style={{ color: "var(--bg)" }}>7</span>
              <span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </span>
        </button>
        <span
          className="adm-brandtext"
          style={{ fontFamily: "var(--script)", fontSize: 24, color: "var(--text)", lineHeight: 1 }}
        >
          siddhant
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-[3px] overflow-y-auto px-3 pt-3">
        {NAV.map((g) => (
          <div key={g.group} className="contents">
            <div className="adm-grouplabel px-[11px] pb-[5px] pt-3.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-muted">
              {g.group}
            </div>
            {g.items.map((item) => {
              const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`adm-nav${active ? " active" : ""}`}
                  title={item.label}
                >
                  <Icon name={item.icon} size={19} />
                  <span className="adm-label flex-1">{item.label}</span>
                  {item.countKey && (
                    <span className="adm-label font-mono text-[0.68rem] text-ink-muted">
                      {counts[item.countKey]}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="flex flex-col gap-[3px] border-t border-line p-3">
        <ThemeToggle className="adm-nav" />
        <button type="button" className="adm-nav" title="sign out" onClick={() => signOut()}>
          <Icon name="logout" size={19} />
          <span className="adm-label">sign out</span>
        </button>
      </div>
    </aside>
  );
}

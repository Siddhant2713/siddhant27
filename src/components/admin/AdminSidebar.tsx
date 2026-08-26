"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NameTile, Signature } from "@/components/ui/Signature";
import { signOut } from "@/app/(admin)/admin/actions";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  exact?: boolean;
  countKey?: "posts" | "projects" | "milestones";
}

const NAV: { group: string; items: NavItem[] }[] = [
  { group: "Content", items: [
    { label: "Dashboard", href: "/admin", icon: "dashboard", exact: true },
    { label: "Posts", href: "/admin/posts", icon: "file", countKey: "posts" },
    { label: "Projects", href: "/admin/projects", icon: "box", countKey: "projects" },
    { label: "Milestones", href: "/admin/milestones", icon: "calendar", countKey: "milestones" },
  ]},
  { group: "Library", items: [
    { label: "Media", href: "/admin/media", icon: "image" },
    { label: "Taxonomy", href: "/admin/taxonomy", icon: "tag" },
  ]},
  { group: "System", items: [
    { label: "Settings", href: "/admin/settings", icon: "settings" },
  ]},
];

// Sidebar: the name in Fraunces, grouped nav with counts, theme/sign-out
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
      className={`adm-sidebar${collapsed ? " is-collapsed" : ""} sticky top-0 flex h-screen flex-none flex-col border-r border-hairline bg-page`}
      style={{
        width: collapsed ? 68 : 260,
        transition: "width var(--dur-collapse) var(--ease-out-quint)",
      }}
    >
      <div className="flex items-center gap-3 px-6 pb-4 pt-8">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          title="Toggle sidebar"
          className="focus-ring flex-none cursor-pointer border-0 bg-transparent p-0"
        >
          <NameTile size={32} />
        </button>
        <div className="adm-brandtext flex flex-col">
          <Signature size={22} />
          <span
            className="font-mono text-fg-50"
            style={{ fontSize: "var(--text-2xs)" }}
          >
            Studio
          </span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-[3px] overflow-y-auto px-3 pt-3">
        {NAV.map((g) => (
          <div key={g.group} className="contents">
            <div
              className="adm-grouplabel px-3 pb-1.5 pt-4 font-mono text-fg-45"
              style={{ fontSize: "var(--text-2xs)" }}
            >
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
                  <Icon name={item.icon} size={16} />
                  <span className="adm-label flex-1">{item.label}</span>
                  {item.countKey && (
                    <span
                      className="adm-label font-mono text-fg-45"
                      style={{ fontSize: "var(--text-2xs)" }}
                    >
                      {counts[item.countKey]}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-hairline p-3">
        <ThemeToggle className="adm-nav" />
        <button
          type="button"
          className="adm-nav"
          title="Sign out"
          onClick={() => signOut()}
        >
          <Icon name="logout" size={16} />
          <span className="adm-label">Sign out</span>
        </button>
      </div>
    </aside>
  );
}

"use client";

import { usePathname } from "next/navigation";

// Slim top bar: breadcrumb + avatar circle.
export function AdminTopbar({ email }: { email: string }) {
  const pathname = usePathname();
  const crumb = pathname.replace(/^\/admin\/?/, "") || "dashboard";
  const initial = (email[0] ?? "s").toUpperCase();

  return (
    <header className="sticky top-0 z-40 flex min-h-[64px] items-center gap-4 border-b border-hairline bg-page px-8 py-3">
      <div
        className="flex items-center gap-2 font-mono text-fg-50"
        style={{ fontSize: "var(--text-2xs)" }}
      >
        <span>Admin</span>
        <span style={{ color: "var(--fg-30)" }}>/</span>
        <span style={{ color: "var(--foreground)" }}>{crumb.split("/")[0]}</span>
      </div>
      <span
        className="ml-auto grid flex-none place-items-center font-serif font-medium"
        style={{
          width: 32,
          height: 32,
          borderRadius: "var(--radius-full)",
          background: "var(--fg-5)",
          boxShadow: "0 0 0 1px var(--fg-8)",
          fontSize: 14,
        }}
        title={email}
      >
        {initial}
      </span>
    </header>
  );
}

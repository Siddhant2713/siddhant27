"use client";

import { usePathname } from "next/navigation";

// Slim glass top bar: breadcrumb + avatar circle (Admin.dc.html).
export function AdminTopbar({ email }: { email: string }) {
  const pathname = usePathname();
  const crumb = pathname.replace(/^\/admin\/?/, "") || "dashboard";
  const initial = (email[0] ?? "s").toLowerCase();

  return (
    <header className="glass sticky top-0 z-40 flex min-h-[57px] items-center gap-4 border-b border-line px-6 py-[11px]">
      <div className="flex items-center gap-2 font-mono text-[0.78rem] text-ink-muted">
        <span>admin</span>
        <span style={{ opacity: 0.5 }}>/</span>
        <span className="text-ink">{crumb.split("/")[0]}</span>
      </div>
      <span
        className="ml-auto grid flex-none place-items-center font-serif"
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "var(--accent-soft)",
          fontWeight: 700,
          fontSize: 15,
          color: "var(--accent-strong)",
        }}
        title={email}
      >
        {initial}
      </span>
    </header>
  );
}

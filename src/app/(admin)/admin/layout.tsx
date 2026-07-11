import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: { default: "admin · siddhant", template: "%s · admin" },
};

// Admin shell: fixed sidebar + slim glass top bar + content column
// (Admin.dc.html). The login page renders bare — the proxy already
// redirects unauthenticated traffic there, so no user ⇒ no shell.
export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <main className="flex-1">{children}</main>;
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return <main className="flex-1">{children}</main>;

  const [posts, projects, milestones] = await Promise.all([
    supabase.from("posts").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("milestones").select("id", { count: "exact", head: true }),
  ]);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar
        counts={{
          posts: posts.count ?? 0,
          projects: projects.count ?? 0,
          milestones: milestones.count ?? 0,
        }}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar email={user.email ?? ""} />
        <div className="w-full max-w-[1160px] flex-1 px-8 pb-16 pt-8 max-md:px-4">{children}</div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Badge } from "@/components/ui/DataDisplay";
import { createClient } from "@/lib/supabase/server";
import { monthYear } from "@/lib/data";
import type { Post, Project } from "@/lib/types";

// Server pages render per-request; keep clock reads out of the component
// body so the compiler lint stays happy.
function clock() {
  const now = new Date();
  const hour = now.getHours();
  return {
    greeting: hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening",
    thisMonth: now.toISOString().slice(0, 7),
    nowMs: now.getTime(),
  };
}

// Dashboard — greeting, stat cards (mono-adjacent serif numerals), recent
// activity, quick actions, drafts (Admin.dc.html §dashboard).
export default async function AdminDashboardPage() {
  const { greeting, thisMonth, nowMs } = clock();
  const supabase = await createClient();

  const [postsRes, projectsRes] = await Promise.all([
    supabase.from("posts").select("id, title, slug, published, published_at, updated_at").order("updated_at", { ascending: false }),
    supabase.from("projects").select("id, title, slug, published, updated_at").order("updated_at", { ascending: false }),
  ]);

  const posts = (postsRes.data ?? []) as Pick<Post, "id" | "title" | "slug" | "published" | "published_at" | "updated_at">[];
  const projects = (projectsRes.data ?? []) as Pick<Project, "id" | "title" | "slug" | "published" | "updated_at">[];
  const drafts = posts.filter((p) => !p.published);
  const publishedThisMonth = posts.filter((p) => p.published && p.published_at?.startsWith(thisMonth)).length;

  const lastPost = posts.find((p) => p.published);
  const daysSince = lastPost?.published_at
    ? Math.floor((nowMs - new Date(lastPost.published_at).getTime()) / 86400000)
    : null;

  const stats = [
    { label: "posts", value: posts.length },
    { label: "drafts", value: drafts.length },
    { label: "published this month", value: publishedThisMonth },
    { label: "projects", value: projects.length },
  ];

  const activity = [
    ...posts.slice(0, 3).map((p) => ({
      id: `post-${p.id}`,
      what: p.title,
      verb: p.published ? "updated post" : "drafted",
      when: monthYear(p.updated_at),
      href: `/admin/posts/${p.id}`,
      published: p.published,
    })),
    ...projects.slice(0, 2).map((p) => ({
      id: `project-${p.id}`,
      what: p.title,
      verb: p.published ? "updated project" : "drafted project",
      when: monthYear(p.updated_at),
      href: `/admin/projects/${p.id}`,
      published: p.published,
    })),
  ].slice(0, 5);

  return (
    <div className="adm-fade">
      <div className="mb-7">
        <Eyebrow className="mb-3">overview</Eyebrow>
        <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "2rem", letterSpacing: "-0.02em" }}>
          {greeting}, siddhant.
        </h1>
        <p className="mb-0 mt-2 text-base text-ink-secondary">
          {drafts.length
            ? `${drafts.length} draft${drafts.length === 1 ? "" : "s"} waiting`
            : "no drafts waiting"}
          {daysSince !== null
            ? `, and it's been ${daysSince} day${daysSince === 1 ? "" : "s"} since your last post.`
            : " — start the first post."}
        </p>
      </div>

      <div className="mb-7 grid gap-3.5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
        {stats.map((s) => (
          <div key={s.label} className="adm-stat rounded-lg border border-line bg-surface-raised p-[18px] pb-4 shadow-e1">
            <div className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ink-muted">{s.label}</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-serif font-semibold text-ink" style={{ fontSize: "2rem", letterSpacing: "-0.02em" }}>
                {s.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="adm-2col grid items-start gap-5 [grid-template-columns:1.5fr_1fr]">
        <div className="rounded-lg border border-line bg-surface-raised p-[22px] shadow-e1">
          <h3 className="m-0 mb-1 font-serif text-[1.1rem] font-semibold">recent activity</h3>
          {activity.length ? (
            activity.map((a) => (
              <Link key={a.id} href={a.href} className="flex items-start gap-[13px] border-b border-line py-[13px] no-underline last:border-b-0">
                <span
                  className="mt-[5px] flex-none"
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: a.published ? "var(--success)" : "var(--warning)",
                  }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.9rem] text-ink">
                    <span className="text-ink-secondary">{a.verb}</span> {a.what}
                  </span>
                  <span className="mt-[3px] block font-mono text-[0.7rem] text-ink-muted">{a.when}</span>
                </span>
                <Badge variant={a.published ? "published" : "draft"}>{a.published ? "live" : "draft"}</Badge>
              </Link>
            ))
          ) : (
            <p className="text-[0.9rem] text-ink-muted">nothing yet — activity shows up as you write.</p>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-lg border border-line bg-surface-raised p-[22px] shadow-e1">
            <h3 className="m-0 mb-3.5 font-serif text-[1.1rem] font-semibold">quick actions</h3>
            <div className="flex flex-col gap-2.5">
              <Link href="/admin/posts/new" className="btn btn-primary w-full justify-center">+ write a post</Link>
              <Link href="/admin/projects/new" className="btn btn-secondary w-full justify-center">+ add a project</Link>
              <Link href="/admin/media" className="btn btn-secondary w-full justify-center">upload media</Link>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-surface-raised p-[22px] shadow-e1">
            <div className="mb-1.5 flex items-center justify-between">
              <h3 className="m-0 font-serif text-[1.1rem] font-semibold">drafts</h3>
              <span className="font-mono text-[0.7rem] text-ink-muted">{drafts.length}</span>
            </div>
            {drafts.length ? (
              drafts.slice(0, 4).map((d) => (
                <Link key={d.id} href={`/admin/posts/${d.id}`} className="flex w-full items-center gap-2.5 border-b border-line py-[11px] no-underline last:border-b-0">
                  <span className="min-w-0 flex-1 truncate text-[0.88rem] text-ink">{d.title || "untitled"}</span>
                  <span className="font-mono text-[0.66rem] text-ink-muted">{monthYear(d.updated_at)}</span>
                </Link>
              ))
            ) : (
              <p className="mb-0 mt-2 text-[0.85rem] text-ink-muted">no drafts — clean desk.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

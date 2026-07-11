import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink, Button } from "@/components/ui/Button";
import { ProjectCard, PostRow, MilestoneRow } from "@/components/ui/Cards";
import { EmptyState } from "@/components/ui/States";
import { CopyEmail } from "@/components/ui/CopyButtons";
import { Icon } from "@/components/ui/Icon";
import {
  getFeaturedProjects,
  getNow,
  getRecentMilestones,
  getRecentPosts,
  getSettings,
} from "@/lib/data";

export const revalidate = 300;

// Home — hero · featured projects · recent writing + now · contact strip
// (design/prototypes/Home.dc.html; 96px top rhythm, 56px between sections).
export default async function HomePage() {
  const [settings, projects, posts, milestones, now] = await Promise.all([
    getSettings(),
    getFeaturedProjects(3),
    getRecentPosts(5),
    getRecentMilestones(3),
    getNow(),
  ]);

  const socials = settings?.socials ?? {};
  const nowSnapshot = now?.blocks?.length
    ? now.blocks
        .slice(0, 3)
        .map((b) => `${b.title} — ${b.body}`.toLowerCase())
        .join(" · ")
    : null;

  return (
    <div className="mx-auto max-w-(--content-max) px-6">
      {/* ===== hero ===== */}
      <section className="pb-14 pt-24">
        {settings?.status_line && <Eyebrow className="mb-5">{settings.status_line}</Eyebrow>}
        <h1
          className="m-0 max-w-[19ch] font-serif font-semibold"
          style={{ fontSize: "3.25rem", lineHeight: 1.05, letterSpacing: "-0.03em" }}
        >
          {settings?.tagline ?? "hey, i'm siddhant."}
        </h1>
        {settings?.description && (
          <p className="mb-0 mt-6 max-w-[62ch] text-[1.125rem] leading-[1.7] text-ink-secondary">
            {settings.description}
          </p>
        )}
        {settings?.now_line && (
          <div className="mt-7 flex items-center gap-2.5 font-mono text-[0.8125rem] text-ink-secondary">
            <span
              className="sid-pulse-dot"
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--accent)",
                boxShadow: "0 0 0 4px var(--accent-soft)",
              }}
            />
            {settings.now_line}
          </div>
        )}
      </section>

      {/* ===== featured projects ===== */}
      <section className="relative border-t border-line py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0"
          style={{
            top: 20,
            left: "-8%",
            width: "60%",
            height: 340,
            background: "radial-gradient(circle at 30% 40%, var(--accent-soft), transparent 62%)",
            filter: "blur(18px)",
            opacity: 0.7,
          }}
        />
        <div className="relative z-10 mb-6 flex items-center justify-between">
          <Eyebrow>selected work</Eyebrow>
          <ArrowLink href="/projects">all projects</ArrowLink>
        </div>
        {projects.length ? (
          <div
            className="relative z-10 grid gap-4"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            {projects.map((p) => (
              <div key={p.id} className="sid-card-reveal">
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="no projects yet">
            the shelf fills up as you ship. the first one&apos;s the hardest.
          </EmptyState>
        )}
      </section>

      {/* ===== writing + now ===== */}
      <section className="grid items-start gap-14 border-t border-line py-14 md:[grid-template-columns:1.5fr_1fr]">
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <Eyebrow>recent writing</Eyebrow>
            <ArrowLink href="/writing">full archive</ArrowLink>
          </div>
          {posts.length ? (
            <div>
              {posts.map((p) => (
                <PostRow key={p.id} post={p} />
              ))}
            </div>
          ) : (
            <EmptyState title="no posts yet">the archive fills up as you write.</EmptyState>
          )}
        </div>
        <div>
          <Eyebrow className="mb-3.5">now</Eyebrow>
          {nowSnapshot && (
            <p className="mb-5 mt-0 max-w-[34ch] text-[0.95rem] leading-[1.65] text-ink-secondary">
              {nowSnapshot}
            </p>
          )}
          {milestones.map((m, i) => (
            <MilestoneRow key={m.id} milestone={m} last={i === milestones.length - 1} />
          ))}
          <div className="mt-2">
            <ArrowLink href="/now">what i&apos;m up to</ArrowLink>
          </div>
        </div>
      </section>

      {/* ===== contact strip ===== */}
      <section className="border-t border-line py-14">
        <Eyebrow className="mb-4">say hi</Eyebrow>
        <h2
          className="m-0 mb-5 max-w-[22ch] font-serif font-semibold"
          style={{ fontSize: "1.875rem", letterSpacing: "-0.015em" }}
        >
          want to build something, or just trade notes?
        </h2>
        <div className="flex flex-wrap items-center gap-5">
          {settings?.email && <CopyEmail email={settings.email} />}
          <div className="flex gap-[18px] font-mono text-[0.8125rem]">
            {socials.github && (
              <a className="ember" href={socials.github} target="_blank" rel="noopener noreferrer">
                github
              </a>
            )}
            {socials.linkedin && (
              <a className="ember" href={socials.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin
              </a>
            )}
            {socials.x && (
              <a className="ember" href={socials.x} target="_blank" rel="noopener noreferrer">
                x
              </a>
            )}
            {settings?.resume_url && (
              <a className="ember" href={settings.resume_url} target="_blank" rel="noopener noreferrer">
                resume
              </a>
            )}
          </div>
          {!settings?.email && !Object.keys(socials).length && (
            <Button href="/contact" variant="secondary">
              <Icon name="mail" size={16} /> get in touch
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

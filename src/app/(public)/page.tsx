import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard, PostRow } from "@/components/ui/Cards";
import { EmptyState } from "@/components/ui/States";
import { ContactButton } from "@/components/ui/ContactButton";
import { ContactCard } from "@/components/ui/ContactCard";
import { PortraitMorph } from "@/components/ui/PortraitMorph";
import {
  FramedCard,
  Panel,
  SectionHeading,
  StatusDot,
} from "@/components/ui/Primitives";
import {
  getFeaturedProjects,
  getRecentPosts,
  getSettings,
} from "@/lib/data";

export const revalidate = 300;

// Home — hero + portrait · featured projects · recent writing · contact card.
// Top padding is deliberately generous (224px): the shader needs room.
export default async function HomePage() {
  const [settings, projects, posts] = await Promise.all([
    getSettings(),
    getFeaturedProjects(4),
    getRecentPosts(4),
  ]);

  return (
    <>
      {/* ===== hero ===== */}
      <section
        className="mx-auto w-full px-6 pb-32 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4" data-reveal>
            <p
              className="m-0 font-medium"
              style={{ fontSize: 20, lineHeight: "var(--leading-snug)" }}
            >
              Hey, I&rsquo;m {settings?.site_name ?? "Siddhant"}
            </p>
            <h1
              className="m-0 font-medium"
              style={{
                fontSize: "clamp(var(--text-hero-sm), 5vw, var(--text-hero))",
                lineHeight: "var(--leading-tight)",
              }}
            >
              {settings?.tagline ?? "Building things that last"}
            </h1>
            {settings?.description && (
              <p
                className="m-0 max-w-[34ch] text-fg-65"
                style={{
                  fontSize: "var(--text-lead)",
                  lineHeight: "var(--leading-normal)",
                }}
              >
                {settings.description}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              {settings?.email && <ContactButton email={settings.email} />}
              <Button href="/projects" variant="secondary">
                See my work
                <span className="arr">
                  <Icon name="arrowRight" size={16} />
                </span>
              </Button>
            </div>
            {settings?.now_line && (
              <div
                className="mt-5 flex items-center gap-2.5 font-mono text-fg-60"
                style={{ fontSize: "var(--text-2xs)" }}
              >
                <StatusDot />
                <span>Currently &mdash; {settings.now_line}</span>
              </div>
            )}
          </div>

          <div className="flex justify-center md:justify-end" data-reveal>
            <FramedCard style={{ width: "100%", maxWidth: 420 }}>
              <div className="relative w-full" style={{ height: 406 }}>
                <PortraitMorph
                  src="/assets/portrait-default.webp"
                  hoverSrc="/assets/portrait-hover.webp"
                  alt={`${settings?.site_name ?? "Siddhant"} portrait`}
                />
              </div>
            </FramedCard>
          </div>
        </div>
      </section>

      {/* ===== featured projects ===== */}
      <section
        className="mx-auto w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="flex justify-center pb-14 pt-20" data-reveal>
          <SectionHeading
            title="My projects"
            lead="A look at the work I'm proud to have shipped."
          />
        </div>
        {projects.length ? (
          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((p, i) => (
              <div key={p.id} data-reveal>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No projects yet">
            The shelf fills up as you ship. The first one&apos;s the hardest.
          </EmptyState>
        )}
        <div className="mt-16 flex justify-center" data-reveal>
          <Button href="/projects" variant="secondary">
            View all projects
            <span className="arr">
              <Icon name="arrowRight" size={16} />
            </span>
          </Button>
        </div>
      </section>

      {/* ===== recent writing ===== */}
      <section
        className="mx-auto w-full px-6 pt-28 md:px-10"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="flex justify-center pb-14" data-reveal>
          <SectionHeading
            title="Recent writing"
            lead="Notes on the parts of the stack I keep rebuilding."
          />
        </div>
        <div
          className="mx-auto"
          style={{ maxWidth: "var(--container-prose)" }}
          data-reveal
        >
          {posts.length ? (
            <Panel>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {posts.map((p) => (
                  <PostRow key={p.id} post={p} />
                ))}
              </ul>
            </Panel>
          ) : (
            <EmptyState title="No posts yet">
              The archive fills up as you write.
            </EmptyState>
          )}
          <div className="mt-8 flex justify-center">
            <Button href="/writing" variant="secondary">
              Read the archive
              <span className="arr">
                <Icon name="arrowRight" size={16} />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== contact ===== */}
      <section
        className="mx-auto mb-20 mt-28 w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <ContactCard
          settings={settings}
          lead="I'm always open to discussing new projects. Happy to trade notes either way."
          action={{ label: "See projects", href: "/projects" }}
        />
      </section>
    </>
  );
}

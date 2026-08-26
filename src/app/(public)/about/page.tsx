import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { EmptyState } from "@/components/ui/States";
import { ContactCard } from "@/components/ui/ContactCard";
import { PortraitMorph } from "@/components/ui/PortraitMorph";
import { FramedCard, ListRow, LogoTile, Panel } from "@/components/ui/Primitives";
import { getAbout, getSettings } from "@/lib/data";
import { renderMdx } from "@/lib/mdx";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About",
  description: "A bit about me.",
  openGraph: {
    images: [ogUrl({ title: "A bit about me", kind: "about", path: "/about" })],
  },
};

// About — prose intro in the 640px column, then stack chips, experience and
// education as panelled rows, closed by the contact card.
export default async function AboutPage() {
  const [about, settings] = await Promise.all([getAbout(), getSettings()]);
  const body = about?.body ? (await renderMdx(about.body)).content : null;

  return (
    <>
      <section
        className="mx-auto w-full px-6 pb-16 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        <div data-reveal>
          <h1
            className="m-0 mb-6 font-serif font-medium"
            style={{
              fontSize: "var(--text-display-sm)",
              lineHeight: "var(--leading-snug)",
            }}
          >
            A bit about me
          </h1>
          {body ? (
            <div className="article">{body}</div>
          ) : (
            <EmptyState title="Story loading…">
              The about page gets written in the CMS — nothing published yet.
            </EmptyState>
          )}
        </div>
      </section>

      {about?.pull_quote && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
          data-reveal
        >
          <blockquote
            className="m-0"
            style={{
              borderLeft: "2px solid var(--fg-15)",
              padding: "4px 0 4px 24px",
            }}
          >
            <p
              className="m-0 font-serif font-medium"
              style={{ fontSize: "1.5rem", lineHeight: "var(--leading-normal)" }}
            >
              {about.pull_quote}
            </p>
          </blockquote>
        </section>
      )}

      {(about?.experience?.length ?? 0) > 0 && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
        >
          <h2
            className="m-0 mb-5 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            Experience
          </h2>
          <div data-reveal>
            <Panel>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {about!.experience.map((e) => (
                  <ListRow
                    key={`${e.range}-${e.role}`}
                    leading={<LogoTile label={e.role} />}
                    title={e.role}
                    meta={
                      <span className="flex items-center gap-2">
                        <span>{e.note}</span>
                        <span style={{ color: "var(--fg-30)" }}>&bull;</span>
                        <span>{e.range}</span>
                      </span>
                    }
                  />
                ))}
              </ul>
            </Panel>
          </div>
        </section>
      )}

      {(about?.education?.length ?? 0) > 0 && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
        >
          <h2
            className="m-0 mb-5 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            Education
          </h2>
          <div data-reveal>
            <Panel>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {about!.education.map((e) => (
                  <ListRow
                    key={`${e.range}-${e.school}`}
                    leading={<LogoTile label={e.school} />}
                    title={e.school}
                    meta={
                      <span className="flex items-center gap-2">
                        <span>{e.note}</span>
                        <span style={{ color: "var(--fg-30)" }}>&bull;</span>
                        <span>{e.range}</span>
                      </span>
                    }
                  />
                ))}
              </ul>
            </Panel>
          </div>
        </section>
      )}

      {about?.interests && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
          data-reveal
        >
          <h2
            className="m-0 mb-4 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            Off-screen
          </h2>
          <p
            className="m-0 text-fg-75"
            style={{
              fontSize: "var(--text-body)",
              lineHeight: "var(--leading-prose)",
            }}
          >
            {about.interests}
          </p>
        </section>
      )}

      {(about?.values?.length ?? 0) > 0 && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
          data-reveal
        >
          <h2
            className="m-0 mb-5 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            What I believe
          </h2>
          <div className="flex flex-col gap-4">
            {about!.values.map((v, i) => (
              <div key={v.title} className="flex items-start gap-3.5">
                <span
                  className="mt-1 font-mono font-medium text-fg-45"
                  style={{ fontSize: "var(--text-2xs)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  className="m-0 text-fg-75"
                  style={{
                    fontSize: "var(--text-body)",
                    lineHeight: "var(--leading-relaxed)",
                  }}
                >
                  <strong style={{ color: "var(--foreground)" }}>{v.title}</strong>{" "}
                  {v.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {about?.resume_url && (
        <section
          className="mx-auto w-full px-6 pb-16 md:px-10"
          style={{ maxWidth: "var(--container-prose)" }}
          data-reveal
        >
          <Button href={about.resume_url} external variant="secondary">
            <Icon name="download" size={16} /> Download resume
          </Button>
        </section>
      )}

      <section
        className="mx-auto mb-20 w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <ContactCard
          settings={settings}
          lead="Always happy to talk about what you're building."
          action={{ label: "See projects", href: "/projects" }}
        >
          <FramedCard style={{ width: 180 }}>
            <div className="relative" style={{ height: 166 }}>
              <PortraitMorph
                src="/assets/portrait-default.webp"
                hoverSrc="/assets/portrait-hover.webp"
                alt={`${settings?.site_name ?? "Siddhant"} portrait`}
              />
            </div>
          </FramedCard>
        </ContactCard>
      </section>
    </>
  );
}

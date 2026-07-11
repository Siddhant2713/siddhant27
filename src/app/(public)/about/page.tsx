import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { EmptyState } from "@/components/ui/States";
import { getAbout } from "@/lib/data";
import { renderMdx } from "@/lib/mdx";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "about",
  description: "a little about siddhant — builder from new delhi.",
  openGraph: { images: [ogUrl({ title: "a little about me", kind: "about", path: "/about" })] },
};

// About — story + pull quote + now + experience + education + off-screen +
// values + resume (About.dc.html, 720px measure).
export default async function AboutPage() {
  const about = await getAbout();
  const body = about?.body ? (await renderMdx(about.body)).content : null;

  return (
    <div className="mx-auto max-w-[720px] px-6">
      <section className="pb-10 pt-24">
        <Eyebrow className="mb-5">about</Eyebrow>
        <h1
          className="m-0 mb-8 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          a little about me
        </h1>
        {body ? (
          <div className="article" style={{ fontSize: "1.125rem" }}>
            {body}
          </div>
        ) : (
          <EmptyState title="story loading…">
            the about page gets written in the CMS — nothing published yet.
          </EmptyState>
        )}
      </section>

      {about?.pull_quote && (
        <section className="pb-10 pt-2">
          <blockquote
            className="m-0"
            style={{ borderLeft: "3px solid var(--accent)", padding: "4px 0 4px 28px" }}
          >
            <p
              className="m-0 font-serif font-medium text-ink"
              style={{ fontSize: "1.5rem", lineHeight: 1.4, letterSpacing: "-0.015em" }}
            >
              {about.pull_quote}
            </p>
          </blockquote>
        </section>
      )}

      {(about?.experience?.length ?? 0) > 0 && (
        <section className="mt-6 border-t border-line py-10">
          <Eyebrow className="mb-6">experience</Eyebrow>
          <div className="flex flex-col gap-[22px]">
            {about!.experience.map((e) => (
              <div
                key={`${e.range}-${e.role}`}
                className="grid items-baseline gap-5 md:[grid-template-columns:150px_1fr]"
              >
                <div className="font-mono text-[0.8125rem] tracking-[0.02em] text-ink-muted">
                  {e.range}
                </div>
                <div>
                  <div className="mb-1 text-[1.0625rem] font-semibold">{e.role}</div>
                  <div className="text-[0.95rem] leading-[1.55] text-ink-secondary">{e.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(about?.education?.length ?? 0) > 0 && (
        <section className="border-t border-line py-10">
          <Eyebrow className="mb-5">education</Eyebrow>
          <div className="flex flex-col gap-[22px]">
            {about!.education.map((e) => (
              <div
                key={`${e.range}-${e.school}`}
                className="grid items-baseline gap-5 md:[grid-template-columns:150px_1fr]"
              >
                <div className="font-mono text-[0.8125rem] tracking-[0.02em] text-ink-muted">
                  {e.range}
                </div>
                <div>
                  <div className="mb-1 text-[1.0625rem] font-semibold">{e.school}</div>
                  <div className="text-[0.95rem] leading-[1.55] text-ink-secondary">{e.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {about?.interests && (
        <section className="border-t border-line py-10">
          <Eyebrow className="mb-4">off-screen</Eyebrow>
          <p className="m-0 max-w-[62ch] text-[1.125rem] leading-[1.7] text-ink-secondary">
            {about.interests}
          </p>
        </section>
      )}

      {(about?.values?.length ?? 0) > 0 && (
        <section className="border-t border-line py-10">
          <Eyebrow className="mb-6">what i believe</Eyebrow>
          <div className="flex flex-col gap-[18px]">
            {about!.values.map((v, i) => (
              <div key={v.title} className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 font-mono text-[0.9rem] font-semibold"
                  style={{ color: "var(--accent-strong)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="m-0 text-[1.0625rem] leading-[1.6] text-ink-secondary">
                  <strong className="text-ink">{v.title}</strong> {v.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {about?.resume_url && (
        <section className="border-t border-line pb-2 pt-10">
          <Button href={about.resume_url} external variant="secondary" size="lg">
            <Icon name="download" size={16} /> download resume
          </Button>
        </section>
      )}
      <div className="pb-14" />
    </div>
  );
}

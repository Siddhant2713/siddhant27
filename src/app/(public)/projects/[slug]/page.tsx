import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/Cards";
import { MetricPill, StatusDot, Tag, STATUS_LABEL } from "@/components/ui/DataDisplay";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { getProjectBySlug, getProjects, getRelatedProjects } from "@/lib/data";
import { renderMdx } from "@/lib/mdx";
import { extractToc } from "@/lib/mdx/toc";
import { creativeWorkJsonLd, JsonLd, ogUrl, SITE_URL } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const title = project.seo_title ?? project.title;
  const description = project.seo_description ?? project.summary;
  const og =
    project.og_image ??
    ogUrl({
      title: project.title,
      kind: "project",
      meta: STATUS_LABEL[project.status],
      path: "/projects",
    });
  return {
    title,
    description,
    alternates: { canonical: project.canonical_url ?? `${SITE_URL}/projects/${project.slug}` },
    openGraph: { title, description, images: [og] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

// Project detail — cover · title · metric pills · mono meta · repo/demo
// buttons · MDX case study with left sticky TOC · gallery · tech stack ·
// related projects (ProjectDetail.dc.html).
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [{ content }, related] = await Promise.all([
    renderMdx(project.body ?? ""),
    getRelatedProjects(project, 2),
  ]);
  const toc = extractToc(project.body ?? "");
  const year = (project.shipped_at ?? project.started_at ?? project.created_at)?.slice(0, 4);

  return (
    <>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <div className="sticky top-[55px] z-40">
        <ReadingProgress />
      </div>
      <div className="mx-auto grid max-w-(--content-max) items-start gap-14 px-6 lg:[grid-template-columns:200px_1fr]">
        {/* left sticky TOC */}
        <aside className="sticky top-24 hidden pt-[120px] lg:block">
          <div className="mb-3.5 pl-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
            on this page
          </div>
          <Toc items={toc} />
        </aside>

        <main className="w-full max-w-[720px] pb-10" style={{ minWidth: 0 }}>
          <section className="pt-14">
            <Link className="ember border-none font-mono text-[0.8125rem]" href="/projects">
              ← all projects
            </Link>

            {/* cover: image, or radial gradient + glyph fallback */}
            <div
              className="relative my-5 mb-7 grid place-items-center overflow-hidden rounded-lg border border-line"
              style={{
                height: 280,
                background:
                  "radial-gradient(120% 120% at 30% 20%, var(--accent-soft), var(--surface))",
              }}
            >
              {project.cover_image ? (
                <Image
                  src={project.cover_image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <span
                  className="font-serif font-semibold"
                  style={{ fontSize: "5rem", color: "var(--accent)", opacity: 0.9 }}
                >
                  {project.title[0]}
                </span>
              )}
            </div>

            <h1
              className="m-0 mb-3 font-serif font-semibold"
              style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              {project.title}
            </h1>
            <p className="m-0 mb-[18px] max-w-[60ch] text-[1.25rem] leading-[1.5] text-ink-secondary">
              {project.summary}
            </p>

            {project.metric && (
              <div className="mb-5 flex flex-wrap gap-2">
                {project.metric.split("|").map((m) => (
                  <MetricPill key={m}>{m.trim()}</MetricPill>
                ))}
              </div>
            )}

            <div className="mb-6 flex flex-wrap items-center gap-4 font-mono text-[0.8125rem] text-ink-secondary">
              {year && <span>{year}</span>}
              <span style={{ color: "var(--border-strong)" }}>·</span>
              <StatusDot status={project.status} />
              {project.role && (
                <>
                  <span style={{ color: "var(--border-strong)" }}>·</span>
                  <span>{project.role}</span>
                </>
              )}
            </div>

            {(project.repo_url || project.demo_url) && (
              <div className="flex flex-wrap gap-2.5">
                {project.repo_url && (
                  <Button href={project.repo_url} external variant="secondary" size="lg">
                    <Icon name="github" size={16} /> GitHub
                  </Button>
                )}
                {project.demo_url && (
                  <Button href={project.demo_url} external size="lg">
                    <Icon name="external" size={16} /> Live demo
                  </Button>
                )}
              </div>
            )}
          </section>

          {/* case study body (H2 sections: problem → … → future scope) */}
          {project.body && (
            <section className="pt-6">
              <div className="article" style={{ fontSize: "1.0625rem" }}>
                {content}
              </div>
            </section>
          )}

          {/* gallery */}
          {project.gallery.length > 0 && (
            <section className="pt-10">
              <Eyebrow className="mb-4">gallery</Eyebrow>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.gallery.map((src) => (
                  <div
                    key={src}
                    className="relative overflow-hidden rounded-md border border-line"
                    style={{ aspectRatio: "4/3", background: "var(--surface)" }}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* tech stack */}
          {project.tech_stack.length > 0 && (
            <section className="mt-10 border-t border-line pt-10">
              <Eyebrow className="mb-4">tech stack</Eyebrow>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </section>
          )}

          {/* related projects */}
          {related.length > 0 && (
            <section className="mt-10 border-t border-line pt-10">
              <Eyebrow className="mb-5">related projects</Eyebrow>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </>
  );
}

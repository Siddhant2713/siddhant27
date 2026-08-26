import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/Cards";
import { StatusDot, Tag, STATUS_LABEL } from "@/components/ui/DataDisplay";
import { Icon } from "@/components/ui/Icon";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { ContactButton } from "@/components/ui/ContactButton";
import {
  DottedPattern,
  FramedCard,
  ListRow,
  Panel,
} from "@/components/ui/Primitives";
import {
  getProjectBySlug,
  getProjects,
  getRelatedProjects,
  getSettings,
} from "@/lib/data";
import { renderMdx } from "@/lib/mdx";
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
    alternates: {
      canonical: project.canonical_url ?? `${SITE_URL}/projects/${project.slug}`,
    },
    openGraph: { title, description, images: [og] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

// Project detail — narrow headline block · full-width framed hero · body in
// the prose column with a facts/stack aside · gallery · related.
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [{ content }, related, settings] = await Promise.all([
    renderMdx(project.body ?? ""),
    getRelatedProjects(project, 2),
    getSettings(),
  ]);
  const year = (
    project.shipped_at ??
    project.started_at ??
    project.created_at
  )?.slice(0, 4);

  return (
    <>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <div className="sticky top-0 z-40">
        <ReadingProgress />
      </div>

      {/* ===== headline ===== */}
      <section
        className="mx-auto w-full px-6 pb-14 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="max-w-[34ch]" data-reveal>
          <div
            className="mb-5 flex flex-wrap items-center gap-3 font-mono text-fg-50"
            style={{ fontSize: "var(--text-2xs)" }}
          >
            <Link href="/projects">Projects</Link>
            {project.role && (
              <>
                <span style={{ color: "var(--fg-30)" }}>&bull;</span>
                <span>{project.role}</span>
              </>
            )}
            {year && (
              <>
                <span style={{ color: "var(--fg-30)" }}>&bull;</span>
                <span>{year}</span>
              </>
            )}
          </div>
          <h1
            className="m-0 mb-4 font-medium"
            style={{
              fontSize: "clamp(var(--text-hero-sm), 4.5vw, var(--text-hero))",
              lineHeight: "var(--leading-tight)",
            }}
          >
            {project.title}
          </h1>
          <p
            className="m-0 text-fg-65"
            style={{
              fontSize: "var(--text-lead)",
              lineHeight: "var(--leading-normal)",
            }}
          >
            {project.summary}
          </p>
        </div>
      </section>

      {/* ===== hero ===== */}
      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <FramedCard>
          <div
            className="relative w-full"
            style={{ aspectRatio: "16/9", background: "var(--fg-5)" }}
          >
            {project.cover_image ? (
              <Image
                src={project.cover_image}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <DottedPattern className="absolute inset-0" />
            )}
          </div>
        </FramedCard>
      </section>

      {/* ===== body + aside ===== */}
      <section
        className="mx-auto grid w-full gap-10 px-6 pb-24 md:px-10 lg:[grid-template-columns:minmax(0,var(--container-prose))_1fr]"
        style={{ maxWidth: "var(--container)" }}
      >
        <div data-reveal>
          {project.body ? (
            <div className="article">{content}</div>
          ) : (
            <p
              className="m-0 text-fg-65"
              style={{ fontSize: "var(--text-body)" }}
            >
              The case study for this one hasn&rsquo;t been written yet.
            </p>
          )}
        </div>

        <aside className="flex flex-col gap-5" data-reveal>
          <Panel>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {project.role && <ListRow title="Role" meta={project.role} />}
              {year && <ListRow title="Year" meta={year} />}
              <ListRow
                title="Status"
                meta={<StatusDot status={project.status} />}
              />
              {project.metric &&
                project.metric
                  .split("|")
                  .map((m) => (
                    <ListRow key={m} title="Result" meta={m.trim()} />
                  ))}
            </ul>
          </Panel>

          {project.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {project.tech_stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}

          {(project.repo_url || project.demo_url) && (
            <div className="flex flex-wrap gap-2.5">
              {project.repo_url && (
                <Button href={project.repo_url} external variant="secondary">
                  <Icon name="github" size={16} /> GitHub
                </Button>
              )}
              {project.demo_url && (
                <Button href={project.demo_url} external variant="secondary">
                  <Icon name="external" size={16} /> Live demo
                </Button>
              )}
            </div>
          )}
        </aside>
      </section>

      {/* ===== gallery ===== */}
      {project.gallery.length > 0 && (
        <section
          className="mx-auto w-full px-6 pb-24 md:px-10"
          style={{ maxWidth: "var(--container)" }}
          data-reveal
        >
          <h2
            className="m-0 mb-4 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            Gallery
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.gallery.map((src) => (
              <FramedCard key={src}>
                <div
                  className="relative"
                  style={{ aspectRatio: "4/3", background: "var(--fg-5)" }}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 540px, 100vw"
                    className="object-cover"
                  />
                </div>
              </FramedCard>
            ))}
          </div>
        </section>
      )}

      {/* ===== next steps ===== */}
      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/projects" variant="secondary">
            All projects
            <span className="arr">
              <Icon name="arrowRight" size={16} />
            </span>
          </Button>
          {settings?.email && (
            <ContactButton email={settings.email} label="Ask about this build" />
          )}
        </div>
      </section>

      {/* ===== related ===== */}
      {related.length > 0 && (
        <section
          className="mx-auto w-full px-6 pb-24 md:px-10"
          style={{ maxWidth: "var(--container)" }}
          data-reveal
        >
          <h2
            className="m-0 mb-5 font-medium text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            Related projects
          </h2>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {related.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

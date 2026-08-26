import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "@/components/ui/DataDisplay";
import { PostRow } from "@/components/ui/Cards";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc, TocMobile } from "@/components/ui/Toc";
import { CopyLink } from "@/components/ui/CopyButtons";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { ContactButton } from "@/components/ui/ContactButton";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Primitives";
import {
  getPostBySlug,
  getPosts,
  getRelatedPosts,
  longDate,
  monthYear,
  getSettings,
} from "@/lib/data";
import { renderMdx } from "@/lib/mdx";
import { extractToc } from "@/lib/mdx/toc";
import { articleJsonLd, JsonLd, ogUrl, SITE_URL } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const title = post.seo_title ?? post.title;
  const description = post.seo_description ?? post.description;
  const og =
    post.og_image ??
    ogUrl({
      title: post.title,
      kind: post.type,
      meta: `${monthYear(post.published_at)}${post.reading_time ? ` · ${post.reading_time} min read` : ""}`,
      path: "/writing",
    });
  return {
    title,
    description,
    alternates: {
      canonical: post.canonical_url ?? `${SITE_URL}/writing/${post.slug}`,
    },
    openGraph: { title, description, type: "article", images: [og] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

// Post detail — reading progress · mono breadcrumb · serif headline · lead ·
// 640px prose column · share row · related · newsletter, with a sticky TOC
// rail from lg up.
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [{ content }, related, settings] = await Promise.all([
    renderMdx(post.body),
    getRelatedPosts(post, 3),
    getSettings(),
  ]);
  const toc = extractToc(post.body);
  const shareUrl = `${SITE_URL}/writing/${post.slug}`;

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <div className="sticky top-0 z-40">
        <ReadingProgress />
      </div>

      <div
        className="mx-auto grid w-full items-start gap-14 px-6 md:px-10 lg:[grid-template-columns:1fr_220px]"
        style={{ maxWidth: "var(--container)" }}
      >
        <article
          className="w-full pb-16 pt-[176px] md:pt-56 lg:justify-self-end"
          style={{ maxWidth: "var(--container-prose)", minWidth: 0 }}
        >
          <div data-reveal>
            <div
              className="mb-5 flex flex-wrap items-center gap-3 font-mono text-fg-50"
              style={{ fontSize: "var(--text-2xs)" }}
            >
              <Link href="/writing">Writing</Link>
              <span style={{ color: "var(--fg-30)" }}>&bull;</span>
              <span>{post.type}</span>
              <span style={{ color: "var(--fg-30)" }}>&bull;</span>
              <span>{longDate(post.published_at)}</span>
              {post.reading_time ? (
                <>
                  <span style={{ color: "var(--fg-30)" }}>&bull;</span>
                  <span>{post.reading_time} min read</span>
                </>
              ) : null}
            </div>

            <h1
              className="m-0 mb-6 font-serif font-medium"
              style={{
                fontSize: "var(--text-display-sm)",
                lineHeight: "var(--leading-snug)",
              }}
            >
              {post.title}
            </h1>

            {post.description && (
              <p
                className="mb-8 mt-0 text-fg-65"
                style={{
                  fontSize: "var(--text-lead-sm)",
                  lineHeight: "var(--leading-normal)",
                }}
              >
                {post.description}
              </p>
            )}

            {(post.tags?.length ?? 0) > 0 && (
              <div className="mb-8 flex flex-wrap gap-2">
                {post.tags!.map((t) => (
                  <Tag key={t.id}>{t.name}</Tag>
                ))}
              </div>
            )}
          </div>

          <TocMobile items={toc} />

          <div className="article" data-reveal>
            {content}
          </div>

          {/* share row */}
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-hairline pt-8">
            <span
              className="font-mono text-fg-50"
              style={{ fontSize: "var(--text-2xs)" }}
            >
              Share
            </span>
            <CopyLink />
            <a
              className="icobtn focus-ring"
              href={`https://x.com/intent/post?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              title="Share on X"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-7-6.1 7H1.7l8-9.2L1 2h7l4.8 6.4L18.9 2zm-2.4 18h1.9L7.6 4H5.6l10.9 16z" />
              </svg>
            </a>
            <a
              className="icobtn focus-ring"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4z" />
              </svg>
            </a>
            <div className="ml-auto flex flex-wrap gap-3">
              <Button href="/writing" variant="secondary">
                More writing
                <span className="arr">
                  <Icon name="arrowRight" size={16} />
                </span>
              </Button>
              {settings?.email && (
                <ContactButton email={settings.email} label="Reply by email" />
              )}
            </div>
          </div>

          {/* related */}
          {related.length > 0 && (
            <section className="mt-12" data-reveal>
              <h2
                className="m-0 mb-4 font-medium text-fg-65"
                style={{ fontSize: "var(--text-ui)" }}
              >
                Keep reading
              </h2>
              <Panel>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {related.map((p) => (
                    <PostRow key={p.id} post={p} />
                  ))}
                </ul>
              </Panel>
            </section>
          )}

          {/* newsletter CTA */}
          {(settings?.newsletter ?? true) && (
            <section
              className="mt-10 rounded-3xl border border-hairline p-7"
              data-reveal
            >
              <h3
                className="m-0 mb-2 font-serif font-medium"
                style={{ fontSize: "1.5rem", lineHeight: "var(--leading-snug)" }}
              >
                Get the next one in your inbox
              </h3>
              <p
                className="m-0 mb-4 text-fg-65"
                style={{
                  fontSize: "var(--text-sm)",
                  lineHeight: "var(--leading-relaxed)",
                }}
              >
                Occasional notes, no more than monthly, no spam.
              </p>
              <NewsletterForm />
            </section>
          )}
        </article>

        {/* sticky TOC rail (≥ lg) */}
        <aside className="sticky top-28 hidden pt-56 lg:block">
          <div
            className="mb-3.5 pl-4 font-mono text-fg-45"
            style={{ fontSize: "var(--text-2xs)" }}
          >
            On this page
          </div>
          <Toc items={toc} />
        </aside>
      </div>
    </>
  );
}

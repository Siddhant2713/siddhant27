import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Tag } from "@/components/ui/DataDisplay";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PostRow } from "@/components/ui/Cards";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc, TocMobile } from "@/components/ui/Toc";
import { CopyLink } from "@/components/ui/CopyButtons";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { getPostBySlug, getPosts, getRelatedPosts, longDate, monthYear, getSettings } from "@/lib/data";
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
    alternates: { canonical: post.canonical_url ?? `${SITE_URL}/writing/${post.slug}` },
    openGraph: { title, description, type: "article", images: [og] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

// Post detail — reading progress · sticky TOC (right rail) · 68ch body ·
// share row · related · newsletter CTA (Post.dc.html).
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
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
      <div className="sticky top-[55px] z-40">
        <ReadingProgress />
      </div>
      <div className="mx-auto grid max-w-(--content-max) items-start gap-14 px-6 lg:[grid-template-columns:1fr_220px]">
        <article className="w-full max-w-[720px] pb-10 pt-14 lg:justify-self-end" style={{ minWidth: 0 }}>
          <Link className="ember border-none font-mono text-[0.8125rem]" href="/writing">
            ← writing
          </Link>

          <div className="mb-4 mt-6 flex items-center gap-2.5">
            <Badge variant="type">{post.type}</Badge>
          </div>
          <h1
            className="m-0 mb-5 font-serif font-semibold"
            style={{ fontSize: "var(--fs-h1)", lineHeight: 1.08, letterSpacing: "-0.02em" }}
          >
            {post.title}
          </h1>
          <div className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-[0.8125rem] text-ink-muted">
            <span>published {longDate(post.published_at)}</span>
            {post.updated_at.slice(0, 10) !== post.published_at && (
              <>
                <span style={{ color: "var(--border-strong)" }}>·</span>
                <span>updated {longDate(post.updated_at)}</span>
              </>
            )}
            {post.reading_time ? (
              <>
                <span style={{ color: "var(--border-strong)" }}>·</span>
                <span>{post.reading_time} min read</span>
              </>
            ) : null}
          </div>
          {(post.tags?.length ?? 0) > 0 && (
            <div className="mb-5 flex flex-wrap gap-2 border-b border-line pb-7">
              {post.tags!.map((t) => (
                <Tag key={t.id}>{t.name}</Tag>
              ))}
            </div>
          )}

          <TocMobile items={toc} />

          <div className="article">{content}</div>

          {/* share row */}
          <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
            <span className="font-mono text-[0.8125rem] text-ink-muted">share</span>
            <CopyLink />
            <a
              className="icobtn"
              href={`https://x.com/intent/post?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              title="Share on X"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-7-6.1 7H1.7l8-9.2L1 2h7l4.8 6.4L18.9 2zm-2.4 18h1.9L7.6 4H5.6l10.9 16z" />
              </svg>
            </a>
            <a
              className="icobtn"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4z" />
              </svg>
            </a>
          </div>

          {/* related */}
          {related.length > 0 && (
            <section className="mt-12 border-t border-line pt-8">
              <Eyebrow className="mb-2">keep reading</Eyebrow>
              {related.map((p) => (
                <PostRow key={p.id} post={p} />
              ))}
            </section>
          )}

          {/* newsletter CTA */}
          {(settings?.newsletter ?? true) && (
            <section className="mt-10 rounded-lg border border-line bg-surface p-7">
              <h3 className="m-0 mb-2 font-serif font-semibold text-ink" style={{ fontSize: "var(--fs-h3)" }}>
                get the next one in your inbox
              </h3>
              <p className="m-0 mb-4 text-[0.875rem] leading-[1.55] text-ink-secondary">
                occasional notes, no more than monthly, no spam.
              </p>
              <NewsletterForm />
            </section>
          )}
        </article>

        {/* sticky TOC rail (≥ lg) */}
        <aside className="sticky top-24 hidden pt-[120px] lg:block">
          <div className="mb-3.5 pl-4 font-mono text-[0.8125rem] uppercase tracking-[0.1em] text-ink-muted">
            on this page
          </div>
          <Toc items={toc} />
        </aside>
      </div>
    </>
  );
}

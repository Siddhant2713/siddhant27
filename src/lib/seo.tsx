import type { Post, Project } from "@/lib/types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

// Shared OG-image route (app/og/route.tsx) — one warm branded template.
export function ogUrl(params: { title: string; kind?: string; meta?: string; path?: string }): string {
  const q = new URLSearchParams();
  q.set("title", params.title);
  if (params.kind) q.set("kind", params.kind);
  if (params.meta) q.set("meta", params.meta);
  if (params.path) q.set("path", params.path);
  return `${SITE_URL}/og?${q.toString()}`;
}

// ---- JSON-LD builders (§8.2) ----

export function personJsonLd(siteName: string, email?: string | null, socials?: Record<string, string>) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Siddhant",
    url: SITE_URL,
    ...(email ? { email } : {}),
    ...(socials ? { sameAs: Object.values(socials).filter(Boolean) } : {}),
  };
}

export function websiteJsonLd(siteName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    description,
    url: SITE_URL,
  };
}

export function articleJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.published_at ?? undefined,
    dateModified: post.updated_at,
    url: `${SITE_URL}/writing/${post.slug}`,
    author: { "@type": "Person", name: "Siddhant", url: SITE_URL },
    ...(post.cover_image ? { image: post.cover_image } : {}),
  };
}

export function creativeWorkJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projects/${project.slug}`,
    author: { "@type": "Person", name: "Siddhant", url: SITE_URL },
    ...(project.repo_url ? { sameAs: project.repo_url } : {}),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

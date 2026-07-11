import { getPosts, getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

function esc(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// RSS 2.0 feed — same posts table the pages read, so it can never drift.
export async function GET() {
  const [posts, settings] = await Promise.all([getPosts(), getSettings()]);

  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/writing/${p.slug}`;
      const pub = p.published_at ? new Date(p.published_at).toUTCString() : undefined;
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${esc(p.description)}</description>`,
        ...(pub ? [`      <pubDate>${pub}</pubDate>`] : []),
        `      <category>${esc(p.type)}</category>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(settings?.site_name ?? "siddhant · 27")}</title>
    <link>${SITE_URL}</link>
    <description>${esc(settings?.description ?? "projects, writing, and everything in between.")}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

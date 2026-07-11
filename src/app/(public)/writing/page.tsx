import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { WritingIndex } from "@/components/public/WritingIndex";
import { getPosts } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "writing",
  description: "notes & essays — dated, unpolished, honest.",
  openGraph: { images: [ogUrl({ title: "notes & essays", kind: "writing", path: "/writing" })] },
};

// Writing — header + rss link, then the filterable dated index
// (Writing.dc.html, 720px measure).
export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-[720px] px-6">
      <section className="pb-7 pt-20">
        <div className="mb-5 flex items-center justify-between">
          <Eyebrow>writing</Eyebrow>
          <a
            className="ember inline-flex items-center gap-1.5 border-none font-mono text-[0.8125rem]"
            href="/rss.xml"
          >
            <Icon name="rss" size={14} /> rss
          </a>
        </div>
        <h1
          className="m-0 mb-3 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          notes &amp; essays
        </h1>
        <p className="m-0 max-w-[56ch] text-[1.125rem] leading-[1.6] text-ink-secondary">
          what i&apos;m learning as i build. dated, unpolished, honest.
        </p>
      </section>
      <WritingIndex posts={posts} />
    </div>
  );
}

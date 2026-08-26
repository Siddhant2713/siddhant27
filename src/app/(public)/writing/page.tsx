import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Primitives";
import { WritingIndex } from "@/components/public/WritingIndex";
import { getPosts } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes and essays — dated, unpolished, honest.",
  openGraph: {
    images: [ogUrl({ title: "Writing", kind: "writing", path: "/writing" })],
  },
};

// Writing — centred page headline, then the filterable dated index grouped
// by year into panels.
export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <>
      <section
        className="mx-auto w-full px-6 pb-[72px] pt-[176px] md:px-10 md:pt-60"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="flex justify-center" data-reveal>
          <SectionHeading
            as="h1"
            size="xl"
            title="Writing"
            lead="What I'm learning as I build. Dated, unpolished, honest."
          />
        </div>
      </section>

      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        <WritingIndex posts={posts} />
      </section>
    </>
  );
}

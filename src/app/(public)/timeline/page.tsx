import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TimelineExplorer } from "@/components/public/TimelineExplorer";
import { getMilestones } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "timeline",
  description: "education, shipped projects, hackathons, and milestones — newest first.",
  openGraph: { images: [ogUrl({ title: "the record so far", kind: "timeline", path: "/timeline" })] },
};

// Timeline — header + category filter + vertical rail (Timeline.dc.html).
export default async function TimelinePage() {
  const milestones = await getMilestones();

  return (
    <div className="mx-auto max-w-[720px] px-6">
      <section className="pb-7 pt-20">
        <Eyebrow className="mb-5">timeline</Eyebrow>
        <h1
          className="m-0 mb-3 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          the record so far
        </h1>
        <p className="m-0 max-w-[56ch] text-[1.125rem] leading-[1.6] text-ink-secondary">
          education, projects shipped, hackathons, and the milestones in between — newest first.
        </p>
      </section>
      <TimelineExplorer milestones={milestones} />
    </div>
  );
}

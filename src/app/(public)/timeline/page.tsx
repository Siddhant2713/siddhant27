import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Primitives";
import { TimelineExplorer } from "@/components/public/TimelineExplorer";
import { getMilestones } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Timeline",
  description:
    "Education, shipped projects, hackathons and milestones — newest first.",
  openGraph: {
    images: [ogUrl({ title: "Timeline", kind: "timeline", path: "/timeline" })],
  },
};

// Timeline — centred headline, then a two-column rail: mono date on the left,
// entry on the right, separated by hairlines.
export default async function TimelinePage() {
  const milestones = await getMilestones();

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
            title="Timeline"
            lead="Shipped things, in the order they happened."
          />
        </div>
      </section>

      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        <TimelineExplorer milestones={milestones} />
      </section>
    </>
  );
}

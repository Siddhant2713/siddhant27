import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectsExplorer } from "@/components/public/ProjectsExplorer";
import { getProjects } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "projects",
  description: "everything siddhant has built — shipped and in progress.",
  openGraph: { images: [ogUrl({ title: "everything i've built", kind: "projects", path: "/projects" })] },
};

// Projects — header + filter/sort bar + 2-col grid (Projects.dc.html).
export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-(--content-max) px-6">
      <section className="pb-8 pt-20">
        <Eyebrow className="mb-5">projects</Eyebrow>
        <h1
          className="m-0 mb-3 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          everything i&apos;ve built
        </h1>
        <p className="m-0 max-w-[56ch] text-[1.125rem] leading-[1.6] text-ink-secondary">
          shipped and in-progress, all in one place.
        </p>
      </section>
      <ProjectsExplorer projects={projects} />
    </div>
  );
}

import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Primitives";
import { ProjectsExplorer } from "@/components/public/ProjectsExplorer";
import { ContactCard } from "@/components/ui/ContactCard";
import { getProjects, getSettings } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Projects",
  description: "Everything I've built — shipped and in progress.",
  openGraph: {
    images: [ogUrl({ title: "My recent work", kind: "projects", path: "/projects" })],
  },
};

// Projects — centred page headline, filter chips, then the card grid.
export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([getProjects(), getSettings()]);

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
            title="My recent work"
            lead="Shipped and in progress, all in one place."
          />
        </div>
      </section>

      <section
        className="mx-auto w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
      >
        <ProjectsExplorer projects={projects} />
      </section>

      <section
        className="mx-auto mb-20 mt-28 w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <ContactCard
          settings={settings}
          title="Got a build in mind?"
          lead="Tell me what you're working on and where it needs to go."
          action={{ label: "About me", href: "/about" }}
        />
      </section>
    </>
  );
}

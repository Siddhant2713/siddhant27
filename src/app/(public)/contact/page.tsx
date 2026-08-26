import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Primitives";
import { ContactCard } from "@/components/ui/ContactCard";
import { getSettings } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — inbox open, replies real.",
  openGraph: {
    images: [ogUrl({ title: "Let's connect", kind: "contact", path: "/contact" })],
  },
};

// Contact — centred headline over the shared contact card.
export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <section
        className="mx-auto w-full px-6 pb-16 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container)" }}
      >
        <div className="flex justify-center" data-reveal>
          <SectionHeading
            as="h1"
            size="lg"
            title="Let's connect"
            lead="One inbox, checked daily. My replies are real."
          />
        </div>
      </section>

      <section
        className="mx-auto mb-20 w-full px-6 md:px-10"
        style={{ maxWidth: "var(--container)" }}
        data-reveal
      >
        <ContactCard
          settings={settings}
          title="Say hello"
          lead="Contract work, a second pair of eyes on a problem, or just notes on what you're building."
          action={{ label: "See projects", href: "/projects" }}
        />
      </section>
    </>
  );
}

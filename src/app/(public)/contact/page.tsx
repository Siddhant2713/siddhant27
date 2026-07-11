import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CopyEmail } from "@/components/ui/CopyButtons";
import { Icon } from "@/components/ui/Icon";
import { getSettings } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "contact",
  description: "get in touch — inbox open, replies real.",
  openGraph: { images: [ogUrl({ title: "let's build something", kind: "contact", path: "/contact" })] },
};

// Contact — warm invite, email + copy, social pills, resume
// (Contact.dc.html, centered 560px column).
export default async function ContactPage() {
  const settings = await getSettings();
  const socials = settings?.socials ?? {};

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-1 flex-col items-center px-6 text-center">
      <section className="w-full pt-[88px]">
        <div className="mb-5 inline-flex">
          <Eyebrow>contact</Eyebrow>
        </div>
        <h1
          className="m-0 mb-4 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          let&apos;s build something
        </h1>
        <p className="mx-auto mb-9 mt-0 max-w-[44ch] text-[1.125rem] leading-[1.6] text-ink-secondary">
          working on something interesting, or just want to trade notes? my inbox is open and i
          actually reply.
        </p>

        {settings?.email && (
          <div className="mb-6 flex justify-center">
            <CopyEmail email={settings.email} />
          </div>
        )}

        <div className="mb-11 flex flex-wrap justify-center gap-2.5 pb-24">
          {socials.github && (
            <a className="soc" href={socials.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={15} /> github
            </a>
          )}
          {socials.linkedin && (
            <a className="soc" href={socials.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin
            </a>
          )}
          {socials.x && (
            <a className="soc" href={socials.x} target="_blank" rel="noopener noreferrer">
              x
            </a>
          )}
          {settings?.resume_url && (
            <a className="soc" href={settings.resume_url} target="_blank" rel="noopener noreferrer">
              <Icon name="download" size={15} /> resume
            </a>
          )}
        </div>
      </section>
    </div>
  );
}

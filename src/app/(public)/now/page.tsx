import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/States";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContactButton } from "@/components/ui/ContactButton";
import { getNow, getSettings, monthYear } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm focused on right now.",
  openGraph: { images: [ogUrl({ title: "What I'm doing now", kind: "now", path: "/now" })] },
};

// Now — a dated intro in the prose column, then the blocks. Everything here
// changes often, which is the point of the page.
export default async function NowPage() {
  const [now, settings] = await Promise.all([getNow(), getSettings()]);

  return (
    <>
      <section
        className="mx-auto w-full px-6 pb-16 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        <div data-reveal>
          {now?.last_updated && (
            <Eyebrow className="mb-5">
              Updated {monthYear(now.last_updated)}
              {now.location ? `, from ${now.location}` : ""}
            </Eyebrow>
          )}
          <h1
            className="m-0 mb-6 font-serif font-medium"
            style={{
              fontSize: "var(--text-display-sm)",
              lineHeight: "var(--leading-snug)",
            }}
          >
            What I&rsquo;m doing now
          </h1>
          <p
            className="m-0 text-fg-75"
            style={{
              fontSize: "var(--text-body)",
              lineHeight: "var(--leading-prose)",
            }}
          >
            A snapshot of my focus at this point in life, not a status feed.
          </p>
        </div>
      </section>

      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        {now?.blocks?.length ? (
          <div className="flex flex-col gap-10">
            {now.blocks.map((b) => (
              <div className="nowblock" key={b.title} data-reveal>
                <h2
                  className="m-0 mb-3 font-medium text-fg-65"
                  style={{ fontSize: "var(--text-ui)" }}
                >
                  {b.title}
                </h2>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="Nothing here yet">
            The now page gets its blocks from the CMS.
          </EmptyState>
        )}

        <div className="mt-12 flex flex-wrap gap-3" data-reveal>
          <Button href="/uses" variant="secondary">
            What I use
            <span className="arr">
              <Icon name="arrowRight" size={16} />
            </span>
          </Button>
          {settings?.email && <ContactButton email={settings.email} />}
        </div>

        <p
          className="mt-10 text-fg-45"
          style={{
            fontSize: "var(--text-sm)",
            lineHeight: "var(--leading-relaxed)",
          }}
        >
          This is a{" "}
          <a
            className="ember"
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            now page
          </a>
          .
        </p>
      </section>
    </>
  );
}

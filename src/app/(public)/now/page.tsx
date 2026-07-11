import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EmptyState } from "@/components/ui/States";
import { getNow } from "@/lib/data";
import { monthYear } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "now",
  description: "what siddhant is focused on right now.",
  openGraph: { images: [ogUrl({ title: "what i'm up to", kind: "now", path: "/now" })] },
};

// Now — sparse blocks (building / learning / reading / focus / goals) with a
// mono last-updated line (Now.dc.html, 640px measure).
export default async function NowPage() {
  const now = await getNow();

  return (
    <div className="mx-auto max-w-[640px] px-6">
      <section className="pb-5 pt-24">
        <Eyebrow className="mb-5">now</Eyebrow>
        <h1
          className="m-0 mb-3.5 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          what i&apos;m up to
        </h1>
        {now?.last_updated && (
          <div className="font-mono text-[0.8125rem] text-ink-muted">
            last updated — {monthYear(now.last_updated)}
            {now.location ? `, from ${now.location}` : ""}
          </div>
        )}
      </section>

      {now?.blocks?.length ? (
        <div className="flex flex-col gap-11 py-6 pb-5">
          {now.blocks.map((b) => (
            <div className="nowblock" key={b.title}>
              <h2
                className="m-0 mb-3 font-serif font-semibold"
                style={{ fontSize: "1.5rem", letterSpacing: "-0.015em" }}
              >
                {b.title}
              </h2>
              <p>{b.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-6">
          <EmptyState title="nothing here yet">
            the now page gets its blocks from the CMS.
          </EmptyState>
        </div>
      )}

      <section className="pb-14 pt-3">
        <p className="m-0 text-[0.95rem] italic leading-[1.6] text-ink-muted">
          this is a{" "}
          <a className="ember not-italic" href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">
            now page
          </a>{" "}
          — a snapshot of my focus at this point in life, not a status feed.
        </p>
      </section>
    </div>
  );
}

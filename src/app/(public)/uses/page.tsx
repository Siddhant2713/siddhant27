import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EmptyState } from "@/components/ui/States";
import { getUses } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "uses",
  description: "the hardware, editor, and tools siddhant works with.",
  openGraph: { images: [ogUrl({ title: "what i work with", kind: "uses", path: "/uses" })] },
};

// Uses — grouped tool lists, mono names (Uses.dc.html, 720px measure).
export default async function UsesPage() {
  const uses = await getUses();

  return (
    <div className="mx-auto max-w-[720px] px-6">
      <section className="pb-6 pt-24">
        <Eyebrow className="mb-5">uses</Eyebrow>
        <h1
          className="m-0 mb-3 font-serif font-semibold"
          style={{ fontSize: "2.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          what i work with
        </h1>
        <p className="m-0 max-w-[56ch] text-[1.125rem] leading-[1.6] text-ink-secondary">
          the hardware, editor, and tools i reach for every day. updated whenever something earns
          its place.
        </p>
      </section>

      {uses?.groups?.length ? (
        <div className="flex flex-col gap-12 pb-14 pt-4">
          {uses.groups.map((g) => (
            <div key={g.group}>
              <Eyebrow className="mb-3">{g.group}</Eyebrow>
              {g.items.map((item) => (
                <div className="urow" key={item.name}>
                  <span className="uname">{item.name}</span>
                  <span className="udesc">{item.note}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="pb-14 pt-4">
          <EmptyState title="no tools listed yet">
            the toolkit gets curated in the CMS.
          </EmptyState>
        </div>
      )}
    </div>
  );
}

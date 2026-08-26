import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/States";
import { ListRow, Panel } from "@/components/ui/Primitives";
import { getUses } from "@/lib/data";
import { ogUrl } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Uses",
  description: "The hardware, editor and tools I work with.",
  openGraph: { images: [ogUrl({ title: "Uses", kind: "uses", path: "/uses" })] },
};

// Uses — grouped tool lists as panelled rows.
export default async function UsesPage() {
  const uses = await getUses();

  return (
    <>
      <section
        className="mx-auto w-full px-6 pb-16 pt-[176px] md:px-10 md:pt-56"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        <div data-reveal>
          <h1
            className="m-0 mb-5 font-serif font-medium"
            style={{
              fontSize: "var(--text-display-sm)",
              lineHeight: "var(--leading-snug)",
            }}
          >
            Uses
          </h1>
          <p
            className="m-0 text-fg-75"
            style={{
              fontSize: "var(--text-body)",
              lineHeight: "var(--leading-prose)",
            }}
          >
            The machine, the editor and the handful of tools that survive every
            reset. Nothing here is a recommendation, it&rsquo;s just what fits how
            I work.
          </p>
        </div>
      </section>

      <section
        className="mx-auto w-full px-6 pb-24 md:px-10"
        style={{ maxWidth: "var(--container-prose)" }}
      >
        {uses?.groups?.length ? (
          uses.groups.map((g) => (
            <div key={g.group} className="mb-10" data-reveal>
              <h2
                className="m-0 mb-4 font-medium text-fg-65"
                style={{ fontSize: "var(--text-ui)" }}
              >
                {g.group}
              </h2>
              <Panel>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {g.items.map((item) => (
                    <ListRow key={item.name} title={item.name} meta={item.note} />
                  ))}
                </ul>
              </Panel>
            </div>
          ))
        ) : (
          <EmptyState title="No tools listed yet">
            The toolkit gets curated in the CMS.
          </EmptyState>
        )}
      </section>
    </>
  );
}

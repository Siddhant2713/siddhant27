import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { CommandPalette, type CmdGroup } from "@/components/ui/CommandPalette";
import { CodeCopyListener } from "@/components/ui/CopyButtons";
import { getPosts, getProjects, getSettings } from "@/lib/data";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/lib/seo";

export const revalidate = 300;

// Public shell: glass sticky header · page · footer · global ⌘K palette.
// The palette gets its "jump to" pages plus recent published content.
export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [settings, posts, projects] = await Promise.all([
    getSettings(),
    getPosts(),
    getProjects(),
  ]);

  const groups: CmdGroup[] = [
    {
      label: "jump to",
      items: [
        { label: "home", kind: "page", href: "/" },
        { label: "projects", kind: "page", href: "/projects" },
        { label: "writing", kind: "page", href: "/writing" },
        { label: "timeline", kind: "page", href: "/timeline" },
        { label: "about", kind: "page", href: "/about" },
        { label: "now", kind: "page", href: "/now" },
        { label: "uses", kind: "page", href: "/uses" },
        { label: "contact", kind: "page", href: "/contact" },
      ],
    },
    ...(projects.length
      ? [
          {
            label: "projects",
            items: projects.slice(0, 6).map((p) => ({
              label: p.title,
              kind: "project",
              href: `/projects/${p.slug}`,
            })),
          },
        ]
      : []),
    ...(posts.length
      ? [
          {
            label: "writing",
            items: posts.slice(0, 6).map((p) => ({
              label: p.title,
              kind: "post",
              href: `/writing/${p.slug}`,
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={websiteJsonLd(settings?.site_name ?? "siddhant · 27", settings?.description ?? "")} />
      <JsonLd data={personJsonLd(settings?.site_name ?? "siddhant · 27", settings?.email, settings?.socials)} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <CommandPalette groups={groups} />
      <CodeCopyListener />
    </>
  );
}

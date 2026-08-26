import { PillNav } from "@/components/ui/PillNav";
import { SiteFrame } from "@/components/ui/SiteFrame";
import { ShaderBackdrop } from "@/components/ui/ShaderBackdrop";
import { RevealObserver } from "@/components/ui/Reveal";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/ui/Footer";
import { CommandPalette, type CmdGroup } from "@/components/ui/CommandPalette";
import { CodeCopyListener } from "@/components/ui/CopyButtons";
import { getPosts, getProjects, getSettings } from "@/lib/data";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/lib/seo";

export const revalidate = 300;

// Public shell: site frame · flow-field backdrop behind the top 900px ·
// floating pill nav · page · footer · global ⌘K palette.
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
      label: "Jump to",
      items: [
        { label: "Home", kind: "page", href: "/" },
        { label: "Projects", kind: "page", href: "/projects" },
        { label: "Writing", kind: "page", href: "/writing" },
        { label: "Timeline", kind: "page", href: "/timeline" },
        { label: "About", kind: "page", href: "/about" },
        { label: "Now", kind: "page", href: "/now" },
        { label: "Uses", kind: "page", href: "/uses" },
        { label: "Contact", kind: "page", href: "/contact" },
      ],
    },
    ...(projects.length
      ? [
          {
            label: "Projects",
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
            label: "Writing",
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
    <div className="relative flex min-h-screen flex-1 flex-col overflow-x-hidden">
      <JsonLd
        data={websiteJsonLd(
          settings?.site_name ?? "Siddhant",
          settings?.description ?? "",
        )}
      />
      <JsonLd
        data={personJsonLd(
          settings?.site_name ?? "Siddhant",
          settings?.email,
          settings?.socials,
        )}
      />

      <SiteFrame />

      {/* the shader needs room to breathe — it sits behind the top 900px */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden"
        style={{ height: 900 }}
      >
        <ShaderBackdrop
          grayscale
          brightness={3}
          iterations={10}
          scale={6}
          flowSpeed={[0, 0.1]}
        />
      </div>

      <PillNav />

      <main className="relative z-[1] flex-1">{children}</main>
      <Footer settings={settings} />

      <CommandPalette groups={groups} />
      <CodeCopyListener />
      <RevealObserver />
      <CustomCursor />
    </div>
  );
}

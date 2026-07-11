import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import { createCssVariablesTheme } from "shiki";
import { mdxComponents } from "@/components/mdx";

// The single shared renderer. The public post/project pages and the admin
// editor preview all call renderMdx() so published output and preview are
// pixel-identical by construction.

// Shiki emits var(--shiki-*) instead of hard-coded colors; globals.css maps
// those onto the warm --code-* tokens so highlighting follows light/dark.
const shikiTheme = createCssVariablesTheme({
  name: "ember-css-vars",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});

const prettyCodeOptions: PrettyCodeOptions = {
  // shiki's ThemeRegistration and rehype-pretty-code's Theme type disagree
  // nominally but are the same shape at runtime.
  theme: shikiTheme as unknown as PrettyCodeOptions["theme"],
  keepBackground: false,
  defaultLang: "plaintext",
};

type RehypePlugin = NonNullable<
  NonNullable<Parameters<typeof compileMDX>[0]["options"]>["mdxOptions"]
>["rehypePlugins"];

export async function renderMdx(source: string) {
  const rehypePlugins: NonNullable<RehypePlugin> = [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "prepend", properties: { className: ["hanchor"], ariaLabel: "link to this section" }, content: { type: "text", value: "#" } }],
    [rehypePrettyCode, prettyCodeOptions],
  ];

  // Mermaid diagrams compile to static SVG at render time, but the chain
  // needs playwright (npx playwright install chromium). Load it lazily so
  // builds and posts without diagrams never touch it.
  if (source.includes("```mermaid")) {
    const rehypeMermaid = (await import("rehype-mermaid")).default;
    rehypePlugins.splice(2, 0, [rehypeMermaid, { strategy: "inline-svg" }]);
  }

  return compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins,
      },
    },
  });
}

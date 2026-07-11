import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeMermaid from "rehype-mermaid";
import { createCssVariablesTheme } from "shiki";
import { mdxComponents } from "@/components/mdx";

// The single shared renderer. The public post page and the admin editor
// preview both call renderMdx() so published output and preview are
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

export async function renderMdx(source: string) {
  return compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          // NOTE: rendering actual mermaid blocks requires a one-time
          //   npx playwright install chromium
          // (rehype-mermaid renders diagrams to static SVG at compile time).
          [rehypeMermaid, { strategy: "inline-svg" }],
          [rehypePrettyCode, prettyCodeOptions],
        ],
      },
    },
  });
}

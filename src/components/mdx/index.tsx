import type { MDXComponents } from "mdx/types";

// MDX component map — every custom element available inside article bodies.
// These are setup placeholders; the real components get built from the
// design system (design/design-system/readme.md) during development:
//   Figure, Callout, CodeBlock, DiagramBlock, Metric, TableOfContents.

function Todo({ name, children }: { name: string; children?: React.ReactNode }) {
  return (
    <div className="my-6 rounded-lg border border-line bg-surface p-4">
      <p className="font-mono text-sm text-ink-muted">[{name} — not built yet]</p>
      {children}
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  Figure: (props) => <Todo name="Figure" {...props} />,
  Callout: (props) => <Todo name="Callout" {...props} />,
  DiagramBlock: (props) => <Todo name="DiagramBlock" {...props} />,
  Metric: (props) => <Todo name="Metric" {...props} />,
  TableOfContents: (props) => <Todo name="TableOfContents" {...props} />,
};

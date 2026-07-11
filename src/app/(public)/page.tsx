// Placeholder home — real page gets built from design/prototypes/Home.dc.html.
export default function HomePage() {
  return (
    <section className="mx-auto max-w-(--content-max) px-6 py-24">
      <p className="font-mono text-sm tracking-(--tracking-meta) uppercase text-ink-muted">
        <span className="text-ember">●</span> project scaffold
      </p>
      <h1 className="mt-4 font-serif text-5xl font-semibold tracking-(--tracking-display)">
        hey, i&apos;m siddhant
      </h1>
      <p className="mt-4 max-w-prose text-lg text-ink-secondary">
        setup complete. the portfolio and CMS get built from here.
      </p>
    </section>
  );
}

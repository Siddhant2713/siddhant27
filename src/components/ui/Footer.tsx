import Link from "next/link";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import type { SiteSettings } from "@/lib/types";

// Footer — four mono link groups, slim newsletter strip, mono © line with
// the ember dot (Home.dc.html §footer).
export function Footer({ settings }: { settings: SiteSettings | null }) {
  const socials = settings?.socials ?? {};
  const year = new Date().getFullYear();

  const ext = (href: string | undefined, label: string) =>
    href ? (
      <a className="ember" href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    ) : null;

  return (
    <footer className="mt-10 border-t border-line bg-surface">
      <div className="mx-auto max-w-(--content-max) px-6 pb-10 pt-[72px]">
        <div className="grid grid-cols-2 items-start gap-8 md:[grid-template-columns:repeat(4,1fr)_1.4fr]">
          <FooterGroup label="write">
            <Link className="ember" href="/writing">writing</Link>
            <Link className="ember" href="/projects">projects</Link>
            <a className="ember" href="/rss.xml">rss</a>
          </FooterGroup>
          <FooterGroup label="more">
            <Link className="ember" href="/now">now</Link>
            <Link className="ember" href="/uses">uses</Link>
            <Link className="ember" href="/about">about</Link>
          </FooterGroup>
          <FooterGroup label="find me">
            {ext(socials.github, "github")}
            {ext(socials.linkedin, "linkedin")}
            {ext(socials.x, "x")}
          </FooterGroup>
          <FooterGroup label="reach">
            <Link className="ember" href="/contact">email</Link>
            {ext(settings?.resume_url ?? undefined, "resume")}
          </FooterGroup>
          {(settings?.newsletter ?? true) && (
            <div className="col-span-2 md:col-span-1">
              <div className="mb-3 font-sans text-[0.9rem] leading-normal text-ink-secondary">
                new posts in your inbox, no more than monthly.
              </div>
              <NewsletterForm compact />
            </div>
          )}
        </div>
        <div className="mt-12 flex items-center gap-2 border-t border-line pt-6 font-mono text-[0.75rem] text-ink-muted">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
          siddhant · 27 — built in the open, {year}.
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 font-mono text-[0.8125rem]">
      <span className="text-[0.7rem] uppercase tracking-[0.06em] text-ink-muted">{label}</span>
      {children}
    </div>
  );
}

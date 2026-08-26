import Link from "next/link";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import type { SiteSettings } from "@/lib/types";

// Footer — a single mono strip: a line on the left, secondary routes on the
// right. The newsletter sits above it when enabled.
export function Footer({ settings }: { settings: SiteSettings | null }) {
  return (
    <footer
      className="mx-auto w-full px-10 pb-16"
      style={{ maxWidth: "var(--container)" }}
    >
      {(settings?.newsletter ?? true) && (
        <div className="mb-10 flex flex-col gap-3 border-t border-hairline pt-10 md:flex-row md:items-center md:justify-between">
          <p
            className="m-0 max-w-[34ch] text-fg-65"
            style={{ fontSize: "var(--text-ui)" }}
          >
            New posts in your inbox, no more than monthly.
          </p>
          <NewsletterForm compact />
        </div>
      )}
      <div
        className="flex flex-wrap justify-between gap-6 font-mono text-fg-50"
        style={{ fontSize: "var(--text-2xs)" }}
      >
        <span>Built in the open</span>
        <div className="flex flex-wrap gap-5">
          <Link href="/now">Now</Link>
          <Link href="/uses">Uses</Link>
          <Link href="/timeline">Timeline</Link>
          <Link href="/contact">Contact</Link>
          <a href="/rss.xml">RSS</a>
        </div>
      </div>
    </footer>
  );
}

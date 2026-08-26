import Link from "next/link";
import { NameTile } from "@/components/ui/Signature";

// 404 — the name tile, a Fraunces line, home link and the ⌘K hint.
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <NameTile size={52} />
      <h1
        className="m-0 font-serif font-medium"
        style={{
          fontSize: "var(--text-display-sm)",
          lineHeight: "var(--leading-snug)",
        }}
      >
        This page wandered off
      </h1>
      <p
        className="m-0 max-w-[40ch] text-fg-65"
        style={{ fontSize: "var(--text-ui)", lineHeight: "var(--leading-relaxed)" }}
      >
        Whatever lived here has moved, or never existed. The rest of the site is
        where you left it.
      </p>
      <Link href="/" className="btn btn-secondary mt-2">
        Back home
      </Link>
      <span
        className="font-mono text-fg-45"
        style={{ fontSize: "var(--text-2xs)" }}
      >
        Or hit ⌘K to search
      </span>
    </div>
  );
}

import Link from "next/link";
import { Tile27 } from "@/components/ui/Signature";

// 404 — on-brand and warm: the 27. tile, a Fraunces line, home link, ⌘K hint
// (Wireframes.dc.html §2b).
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <Tile27 size={52} />
      <h1
        className="m-0 font-serif font-semibold"
        style={{ fontSize: "2rem", letterSpacing: "-0.02em" }}
      >
        this page wandered off
      </h1>
      <p className="m-0 max-w-[40ch] text-ink-secondary">
        whatever lived here has moved, or never existed. the rest of the site is where you left it.
      </p>
      <Link href="/" className="btn btn-secondary mt-2">
        ← home
      </Link>
      <span className="font-mono text-[0.75rem] text-ink-muted">or hit ⌘K to search</span>
    </div>
  );
}

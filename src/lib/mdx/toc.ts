// Extract h2/h3 headings from raw MDX for the sticky TOC. The slug logic
// mirrors github-slugger (what rehype-slug uses) closely enough for the
// heading text this site produces (lowercase ascii + punctuation strip).

export interface TocEntry {
  id: string;
  label: string;
  sub?: boolean;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`~[\]()]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export function extractToc(mdx: string): TocEntry[] {
  const out: TocEntry[] = [];
  const seen = new Map<string, number>();
  let inFence = false;
  for (const line of mdx.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(##{1,2})\s+(.+)$/.exec(line.trim());
    if (!m) continue;
    const label = m[2].replace(/#+\s*$/, "").trim();
    let id = slugify(label);
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n > 0) id = `${id}-${n}`;
    out.push({ id, label, sub: m[1].length === 3 });
  }
  return out;
}

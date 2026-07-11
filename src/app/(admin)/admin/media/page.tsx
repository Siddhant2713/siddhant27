import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaLibrary, type MediaFile } from "@/components/admin/MediaLibrary";
import { createClient } from "@/lib/supabase/server";

const BUCKETS = ["media", "covers", "gallery"];

// Media library — lists every file across the three public buckets.
export default async function AdminMediaPage() {
  const supabase = await createClient();

  const files: MediaFile[] = [];
  for (const bucket of BUCKETS) {
    const { data } = await supabase.storage.from(bucket).list("", {
      limit: 200,
      sortBy: { column: "created_at", order: "desc" },
    });
    for (const f of data ?? []) {
      if (!f.id) continue; // skip folders
      const { data: pub } = supabase.storage.from(bucket).getPublicUrl(f.name);
      files.push({
        bucket,
        name: f.name,
        url: pub.publicUrl,
        size: (f.metadata as { size?: number } | null)?.size ?? 0,
        createdAt: f.created_at ?? "",
      });
    }
  }

  return (
    <div className="adm-fade">
      <div className="mb-4">
        <Eyebrow className="mb-2.5">library</Eyebrow>
        <h1 className="m-0 font-serif font-semibold" style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}>
          media
        </h1>
      </div>
      <MediaLibrary files={files} />
    </div>
  );
}

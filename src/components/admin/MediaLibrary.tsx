"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";
import { deleteMedia } from "@/app/(admin)/admin/actions";
import { createClient } from "@/lib/supabase/client";

export interface MediaFile {
  bucket: string;
  name: string;
  url: string;
  size: number;
  createdAt: string;
}

const BUCKETS = ["media", "covers", "gallery"] as const;

function fmtSize(bytes: number): string {
  if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// Media library — drag-drop upload with progress tiles, thumbnail grid,
// bucket filter, copy-URL, delete-confirm (Admin.dc.html §media).
export function MediaLibrary({ files }: { files: MediaFile[] }) {
  const router = useRouter();
  const { toast, fire } = useToast();
  const [bucket, setBucket] = useState<(typeof BUCKETS)[number]>("media");
  const [uploading, setUploading] = useState<string[]>([]);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  const shown = files.filter((f) => f.bucket === bucket);
  const totalSize = files.reduce((s, f) => s + f.size, 0);

  const upload = async (list: FileList | null) => {
    if (!list?.length) return;
    const supabase = createClient();
    for (const file of Array.from(list)) {
      const path = `${Date.now().toString(36)}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}`;
      setUploading((u) => [...u, file.name]);
      const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: false });
      setUploading((u) => u.filter((n) => n !== file.name));
      if (error) {
        fire({ title: "upload failed.", body: error.message, variant: "error" });
      } else {
        fire({ title: "uploaded.", body: file.name });
      }
    }
    router.refresh();
  };

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      fire({ title: "copied.", body: "url is on your clipboard." });
    } catch {}
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1.5">
          {BUCKETS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBucket(b)}
              className="cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[0.72rem] transition-all"
              style={
                bucket === b
                  ? { borderColor: "var(--accent)", background: "var(--accent)", color: "var(--on-accent)" }
                  : { borderColor: "var(--border-strong)", background: "transparent", color: "var(--text-secondary)" }
              }
            >
              {b}
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.74rem] text-ink-muted">
          {files.length} files · {fmtSize(totalSize)}
        </span>
      </div>

      {/* drop zone */}
      <label
        className="mb-5 flex cursor-pointer items-center justify-center gap-2.5 rounded-lg border-[1.5px] border-dashed bg-surface p-5 text-ink-secondary"
        style={{ borderColor: "var(--border-strong)" }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void upload(e.dataTransfer.files);
        }}
      >
        <Icon name="upload" size={20} style={{ color: "var(--accent)" }} />
        <span className="text-[0.9rem] text-ink">
          drop files here, or <span style={{ color: "var(--accent-strong)" }}>browse</span>
        </span>
        <span className="font-mono text-[0.7rem] text-ink-muted">png · jpg · svg · webp — up to 10MB</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => void upload(e.target.files)}
        />
      </label>

      {(shown.length || uploading.length) ? (
        <div className="grid gap-3.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}>
          {uploading.map((name) => (
            <div key={name} className="overflow-hidden rounded-lg border bg-surface-raised shadow-e1" style={{ borderColor: "var(--accent)" }}>
              <div className="grid place-items-center" style={{ aspectRatio: "16/10", background: "var(--surface)" }}>
                <span className="spin inline-block" style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid var(--border-strong)", borderTopColor: "var(--accent)" }} />
              </div>
              <div className="px-[11px] py-[9px]">
                <div className="truncate font-mono text-[0.72rem] text-ink">{name}</div>
                <div className="mt-1 font-mono text-[0.62rem]" style={{ color: "var(--accent-strong)" }}>uploading…</div>
              </div>
            </div>
          ))}
          {shown.map((f) => (
            <div key={f.name} className="adm-mediatile overflow-hidden rounded-lg border border-line bg-surface-raised shadow-e1">
              <div className="relative" style={{ aspectRatio: "16/10", background: "var(--surface)" }}>
                <Image src={f.url} alt={f.name} fill sizes="200px" className="object-cover" unoptimized />
              </div>
              <div className="px-[11px] py-[9px]">
                <div className="truncate font-mono text-[0.72rem] text-ink">{f.name}</div>
                <div className="mt-0.5 font-mono text-[0.64rem] text-ink-muted">{fmtSize(f.size)}</div>
                <div className="mt-1.5 flex gap-1">
                  <button type="button" className="adm-rowbtn" title="copy url" onClick={() => void copyUrl(f.url)}>
                    <Icon name="copy" size={14} />
                  </button>
                  {confirming === f.name ? (
                    <button
                      type="button"
                      className="adm-rowbtn"
                      style={{ color: "var(--danger)", borderColor: "var(--danger)" }}
                      title="confirm delete"
                      disabled={pending}
                      onClick={() =>
                        startTransition(async () => {
                          const res = await deleteMedia(f.bucket, f.name);
                          setConfirming(null);
                          if (res.ok) {
                            fire({ title: "deleted.", variant: "warn" });
                            router.refresh();
                          } else fire({ title: "couldn't delete.", variant: "error" });
                        })
                      }
                    >
                      <Icon name="check" size={14} />
                    </button>
                  ) : (
                    <button type="button" className="adm-rowbtn" title="delete" onClick={() => setConfirming(f.name)} onBlur={() => setConfirming(null)}>
                      <Icon name="trash" size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <label
          className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-[1.5px] border-dashed bg-surface px-[30px] py-[72px] text-center text-ink-secondary"
          style={{ borderColor: "var(--border-strong)" }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void upload(e.dataTransfer.files);
          }}
        >
          <span className="grid place-items-center" style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--accent-soft)" }}>
            <Icon name="upload" size={24} style={{ color: "var(--accent-strong)" }} />
          </span>
          <span className="font-serif text-[1.2rem] font-semibold text-ink">no media yet</span>
          <span className="max-w-[38ch] text-[0.9rem]">
            drop images here, or <span style={{ color: "var(--accent-strong)" }}>browse</span>.
          </span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => void upload(e.target.files)} />
        </label>
      )}

      <ToastView toast={toast} />
    </>
  );
}

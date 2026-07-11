"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/DataDisplay";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";
import { saveProject, type ProjectDraft } from "@/app/(admin)/admin/actions";
import type { Project } from "@/lib/types";

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type SaveState = "saved" | "saving" | "unsaved" | "failed";

// Project editor — same shell as the post editor: fields + MDX case study
// left, project-specific meta drawer right, autosave, sticky action bar.
export function ProjectEditor({ project }: { project: Project | null }) {
  const router = useRouter();
  const { toast, fire } = useToast();

  const [id, setId] = useState(project?.id);
  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [body, setBody] = useState(project?.body ?? "");
  const [status, setStatus] = useState(project?.status ?? "wip");
  const [metric, setMetric] = useState(project?.metric ?? "");
  const [role, setRole] = useState(project?.role ?? "");
  const [techStack, setTechStack] = useState((project?.tech_stack ?? []).join(", "));
  const [repoUrl, setRepoUrl] = useState(project?.repo_url ?? "");
  const [demoUrl, setDemoUrl] = useState(project?.demo_url ?? "");
  const [coverImage, setCoverImage] = useState(project?.cover_image ?? "");
  const [gallery, setGallery] = useState((project?.gallery ?? []).join("\n"));
  const [startedAt, setStartedAt] = useState(project?.started_at ?? "");
  const [shippedAt, setShippedAt] = useState(project?.shipped_at ?? "");
  const [featured, setFeatured] = useState(project?.featured ?? false);
  const [published, setPublished] = useState(project?.published ?? false);
  const [saveState, setSaveState] = useState<SaveState>(project ? "saved" : "unsaved");
  const [busy, setBusy] = useState(false);

  const onTitleChange = (v: string) => {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  };

  const buildDraft = (): ProjectDraft => ({
    id,
    title,
    slug,
    summary,
    body: body || null,
    status,
    metric: metric || null,
    role: role || null,
    tech_stack: techStack.split(",").map((s) => s.trim()).filter(Boolean),
    repo_url: repoUrl || null,
    demo_url: demoUrl || null,
    cover_image: coverImage || null,
    gallery: gallery.split("\n").map((s) => s.trim()).filter(Boolean),
    started_at: startedAt || null,
    shipped_at: shippedAt || null,
    featured,
    published,
  });

  const doSave = async (draft: ProjectDraft): Promise<string | null> => {
    setSaveState("saving");
    const res = await saveProject(draft);
    if (res.ok) {
      const savedId = draft.id ?? res.data?.id ?? null;
      if (!draft.id && res.data) {
        setId(res.data.id);
        window.history.replaceState(null, "", `/admin/projects/${res.data.id}`);
      }
      setSaveState("saved");
      return savedId;
    }
    setSaveState("failed");
    return null;
  };

  // autosave
  const skipFirst = useRef(true);
  useEffect(() => {
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }
    setSaveState("unsaved");
    if (!title.trim() || !slug.trim()) return;
    const t = setTimeout(() => void doSave(buildDraft()), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, slug, summary, body, status, metric, role, techStack, repoUrl, demoUrl, coverImage, gallery, startedAt, shippedAt, featured]);

  const onPublishToggle = async (next: boolean) => {
    setBusy(true);
    const savedId = await doSave({ ...buildDraft(), published: next });
    if (savedId) {
      setPublished(next);
      fire(
        next
          ? { title: "published.", body: `"${slug}" is live.` }
          : { title: "unpublished.", body: "back to draft.", variant: "warn" },
      );
      router.refresh();
    } else {
      fire({ title: "couldn't save.", variant: "error" });
    }
    setBusy(false);
  };

  const saveDot = { saved: "var(--success)", saving: "var(--warning)", unsaved: "var(--warning)", failed: "var(--danger)" }[saveState];
  const saveLabel = { saved: "saved", saving: "saving…", unsaved: "unsaved changes", failed: "save failed — retrying on next edit" }[saveState];

  return (
    <div className="adm-fade">
      <div className="mb-[22px] flex flex-wrap items-center gap-3.5">
        <Link href="/admin/projects" className="adm-rowbtn" style={{ borderColor: "var(--border)" }} title="back">
          <Icon name="arrowLeft" size={16} />
        </Link>
        <div className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 4px var(--accent-soft)" }} />
          editor · project
        </div>
        <Badge variant={published ? "published" : "draft"}>{published ? "published" : "draft"}</Badge>
        <span className="ml-auto flex items-center gap-[7px] font-mono text-[0.72rem] text-ink-muted">
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: saveDot }} />
          {saveLabel}
        </span>
      </div>

      <div className="adm-2col grid items-start gap-7 [grid-template-columns:1fr_250px]">
        <div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.82rem] font-semibold">title</label>
            <input className="adm-in w-full text-base" value={title} onChange={(e) => onTitleChange(e.target.value)} />
          </div>
          <div className="adm-2col mb-4 grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-[0.82rem] font-semibold">slug</label>
              <input
                className="adm-in w-full font-mono text-[0.85rem]"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setSlugTouched(true);
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[0.82rem] font-semibold">status</label>
              <select className="adm-in w-full font-mono text-[0.85rem]" value={status} onChange={(e) => setStatus(e.target.value as Project["status"])}>
                <option value="wip">in progress</option>
                <option value="shipped">shipped</option>
                <option value="archived">archived</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.82rem] font-semibold">summary (one-liner for cards)</label>
            <textarea className="adm-in w-full resize-y" rows={2} value={summary} onChange={(e) => setSummary(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.82rem] font-semibold">
              case study · mdx
              <span className="ml-2 font-mono text-[0.66rem] font-normal text-ink-muted">
                H2 sections: problem → approach → architecture → key features → challenges → learnings → future scope
              </span>
            </label>
            <textarea
              className="adm-in min-h-[360px] w-full resize-y font-mono text-[0.85rem] leading-[1.6]"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={"## problem\n\n…\n\n## approach\n\n…"}
            />
          </div>
        </div>

        <div className="sticky top-20 flex flex-col gap-[18px]">
          <div className="rounded-lg border border-line bg-surface-raised p-[18px] shadow-e1">
            <div className="mb-3.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">meta</div>
            <div className="flex flex-col gap-[11px] text-[0.85rem]">
              <label className="flex cursor-pointer items-center gap-2.5 text-[0.88rem]">
                <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} style={{ accentColor: "var(--accent)", width: 17, height: 17 }} />
                feature on home
              </label>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">metric pills (| separated)</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={metric} onChange={(e) => setMetric(e.target.value)} placeholder="gemma-2b · Q4 | 0 network calls" />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">role</div>
                <input className="adm-in w-full text-[0.82rem]" value={role} onChange={(e) => setRole(e.target.value)} placeholder="solo — design & engineering" />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">tech stack (comma separated)</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={techStack} onChange={(e) => setTechStack(e.target.value)} />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">repo url</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">demo url</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={demoUrl} onChange={(e) => setDemoUrl(e.target.value)} />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">cover image url</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} />
              </div>
              <div>
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">gallery urls (one per line)</div>
                <textarea className="adm-in w-full resize-y font-mono text-[0.72rem]" rows={3} value={gallery} onChange={(e) => setGallery(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="mb-1.5 text-[0.78rem] text-ink-muted">started</div>
                  <input type="date" className="adm-in w-full font-mono text-[0.72rem]" value={startedAt} onChange={(e) => setStartedAt(e.target.value)} />
                </div>
                <div>
                  <div className="mb-1.5 text-[0.78rem] text-ink-muted">shipped</div>
                  <input type="date" className="adm-in w-full font-mono text-[0.72rem]" value={shippedAt} onChange={(e) => setShippedAt(e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass sticky bottom-0 -mx-8 mt-7 flex items-center gap-3 border-t border-line px-8 py-3.5 max-md:-mx-4 max-md:px-4">
        <span className="font-mono text-[0.72rem] text-ink-muted">{saveLabel}</span>
        <div className="ml-auto flex gap-2.5">
          {published && slug && (
            <a href={`/projects/${slug}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              view live
            </a>
          )}
          <button type="button" className="btn btn-secondary" disabled={busy || !title.trim()} onClick={() => void doSave(buildDraft()).then((ok) => ok && fire({ title: "draft saved.", variant: "warn" }))}>
            save draft
          </button>
          {published ? (
            <button type="button" className="btn btn-danger" disabled={busy} onClick={() => void onPublishToggle(false)}>
              unpublish
            </button>
          ) : (
            <button type="button" className="btn btn-primary" disabled={busy || !title.trim()} onClick={() => void onPublishToggle(true)}>
              publish
            </button>
          )}
        </div>
      </div>

      <ToastView toast={toast} />
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/DataDisplay";
import { Icon } from "@/components/ui/Icon";
import { ToastView, useToast } from "@/components/admin/Toast";
import { publishPost, renderPreview, savePost, createTag, type PostDraft } from "@/app/(admin)/admin/actions";
import type { Category, Post, Tag } from "@/lib/types";

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type SaveState = "saved" | "saving" | "unsaved" | "failed";
type View = "edit" | "split" | "preview";

// Two-pane MDX editor (Admin.dc.html §editor): fields + body left, meta
// drawer right, sticky action bar, autosave, live preview through the
// shared renderer (/admin/preview → renderMdx → same tree as production).
export function PostEditor({
  post,
  allTags,
  categories,
}: {
  post: Post | null;
  allTags: Tag[];
  categories: Category[];
}) {
  const router = useRouter();
  const { toast, fire } = useToast();

  const [id, setId] = useState(post?.id);
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [type, setType] = useState(post?.type ?? "article");
  const [description, setDescription] = useState(post?.description ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [coverImage, setCoverImage] = useState(post?.cover_image ?? "");
  const [categoryId, setCategoryId] = useState(post?.category_id ?? "");
  const [featured, setFeatured] = useState(post?.featured ?? false);
  const [pinned, setPinned] = useState(post?.pinned ?? false);
  const [published, setPublished] = useState(post?.published ?? false);
  const [tagIds, setTagIds] = useState<string[]>(post?.tags?.map((t) => t.id) ?? []);
  const [tags, setTags] = useState<Tag[]>(allTags);
  const [newTag, setNewTag] = useState("");

  const [view, setView] = useState<View>("split");
  const [saveState, setSaveState] = useState<SaveState>(post ? "saved" : "unsaved");
  const [previewNode, setPreviewNode] = useState<React.ReactNode>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onTitleChange = (v: string) => {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  };

  // ---- draft assembly (fresh closure over current state each render) ----
  const buildDraft = (): PostDraft => ({
    id,
    title,
    slug,
    description,
    type,
    body,
    cover_image: coverImage || null,
    category_id: categoryId || null,
    featured,
    pinned,
    published,
    tag_ids: tagIds,
  });

  const doSave = async (draft: PostDraft): Promise<string | null> => {
    setSaveState("saving");
    const res = await savePost(draft);
    if (res.ok) {
      const savedId = draft.id ?? res.data?.id ?? null;
      if (!draft.id && res.data) {
        setId(res.data.id);
        window.history.replaceState(null, "", `/admin/posts/${res.data.id}`);
      }
      setSaveState("saved");
      return savedId;
    }
    setSaveState("failed");
    return null;
  };

  // ---- autosave: 1.5s after the last change (needs a title to create) ----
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
  }, [title, slug, type, description, body, coverImage, categoryId, featured, pinned, tagIds]);

  // ---- live preview: debounce 600ms through the shared renderer. The
  // server action returns the actual RSC tree, so what renders here is the
  // published page's exact output — one pipeline, no drift.
  useEffect(() => {
    if (view === "edit") return;
    const t = setTimeout(async () => {
      try {
        const res = await renderPreview(body);
        if (res.ok) {
          setPreviewNode(res.node);
          setPreviewError(null);
        } else {
          setPreviewError(res.error);
        }
      } catch {
        setPreviewError("preview unreachable");
      }
    }, 600);
    return () => clearTimeout(t);
  }, [body, view]);

  const onPublishToggle = async (next: boolean) => {
    setBusy(true);
    const savedId = await doSave(buildDraft());
    if (savedId) {
      const res = await publishPost(savedId, next);
      if (res.ok) {
        setPublished(next);
        fire(
          next
            ? { title: "published.", body: `"${slug}" is live.` }
            : { title: "unpublished.", body: "back to draft.", variant: "warn" },
        );
        router.refresh();
      } else {
        fire({ title: "couldn't publish.", body: res.error, variant: "error" });
      }
    } else {
      fire({ title: "couldn't save.", variant: "error" });
    }
    setBusy(false);
  };

  const addTag = async () => {
    const name = newTag.trim();
    if (!name) return;
    const existing = tags.find((t) => t.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      if (!tagIds.includes(existing.id)) setTagIds((ids) => [...ids, existing.id]);
      setNewTag("");
      return;
    }
    const res = await createTag(name);
    if (res.ok && res.data) {
      const tag: Tag = { id: res.data.id, name, slug: slugify(name) };
      setTags((ts) => [...ts, tag]);
      setTagIds((ids) => [...ids, tag.id]);
      setNewTag("");
    } else {
      fire({ title: "couldn't create tag.", variant: "error" });
    }
  };

  const seoErr = description.length > 0 && description.length < 50;
  const saveDot = { saved: "var(--success)", saving: "var(--warning)", unsaved: "var(--warning)", failed: "var(--danger)" }[saveState];
  const saveLabel = { saved: "saved", saving: "saving…", unsaved: "unsaved changes", failed: "save failed — retrying on next edit" }[saveState];

  const showEditor = view !== "preview";
  const showPreview = view !== "edit";

  return (
    <div className="adm-fade">
      {/* header row */}
      <div className="mb-[22px] flex flex-wrap items-center gap-3.5">
        <Link href="/admin/posts" className="adm-rowbtn" style={{ borderColor: "var(--border)" }} title="back">
          <Icon name="arrowLeft" size={16} />
        </Link>
        <div className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 4px var(--accent-soft)" }} />
          editor · post
        </div>
        <Badge variant={published ? "published" : "draft"}>{published ? "published" : "draft"}</Badge>
        <span className="ml-auto flex items-center gap-[7px] font-mono text-[0.72rem] text-ink-muted">
          {saveState === "saving" ? (
            <span className="spin inline-block" style={{ width: 11, height: 11, borderRadius: "50%", border: "2px solid var(--border-strong)", borderTopColor: "var(--warning)" }} />
          ) : (
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: saveDot }} />
          )}
          {saveLabel}
        </span>
      </div>

      <div className="adm-2col grid items-start gap-7 [grid-template-columns:1fr_250px]">
        {/* left: fields + body */}
        <div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.82rem] font-semibold">title</label>
            <input className="adm-in w-full text-base" value={title} onChange={(e) => onTitleChange(e.target.value)} placeholder="what did you figure out?" />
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
              <div className="mt-[5px] text-[0.72rem] text-ink-muted">auto from title · editable</div>
            </div>
            <div>
              <label className="mb-1.5 block text-[0.82rem] font-semibold">type</label>
              <select className="adm-in w-full font-mono text-[0.85rem]" value={type} onChange={(e) => setType(e.target.value as Post["type"])}>
                <option value="article">article</option>
                <option value="research-note">research-note</option>
                <option value="experiment">experiment</option>
                <option value="til">til</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[0.82rem] font-semibold">description</label>
            <textarea
              className="adm-in w-full resize-y"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="one or two sentences for the index, search + social cards"
              style={seoErr ? { borderColor: "var(--danger)" } : undefined}
            />
            <div className="mt-[5px] text-[0.72rem]" style={{ color: seoErr ? "var(--danger)" : "var(--text-muted)" }}>
              {seoErr ? "needs at least 50 characters for good SEO" : `${description.length}/160`}
            </div>
          </div>

          {/* body: edit / split / preview */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2.5">
              <label className="text-[0.82rem] font-semibold">body · mdx</label>
              <div className="inline-flex gap-0.5 rounded-md border border-line bg-surface p-[3px]">
                {(["edit", "split", "preview"] as View[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    className="cursor-pointer rounded-sm border-0 px-2.5 py-1 font-mono text-[0.72rem]"
                    style={
                      view === v
                        ? { background: "var(--surface-raised)", color: "var(--text)", boxShadow: "var(--e1)" }
                        : { background: "transparent", color: "var(--text-muted)" }
                    }
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-line-strong">
              <div className="flex min-h-[420px] items-stretch">
                {showEditor && (
                  <textarea
                    className="adm-in min-h-[420px] w-full min-w-0 flex-1 resize-none rounded-none border-0 font-mono text-[0.85rem] leading-[1.6]"
                    style={showPreview ? { borderRight: "1px solid var(--border)" } : undefined}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder={"write in mdx — ## headings, ```code fences```, and <Callout>, <Figure>, <Metric>, <DiagramBlock> blocks."}
                  />
                )}
                {showPreview && (
                  <div className="max-h-[560px] min-w-0 flex-1 overflow-y-auto bg-surface-raised px-6 py-[22px]">
                    <div className="mb-3.5 flex items-center gap-2.5">
                      <span className="font-mono text-[0.8125rem] text-ink-muted">live preview</span>
                      <Badge variant="type">{type}</Badge>
                    </div>
                    <h2 className="m-0 mb-2.5 font-serif font-semibold text-ink" style={{ fontSize: "1.4rem", lineHeight: 1.15, letterSpacing: "-0.015em" }}>
                      {title || "untitled"}
                    </h2>
                    {previewError ? (
                      <div className="rounded-md border p-3 font-mono text-[0.75rem]" style={{ borderColor: "var(--danger)", background: "var(--danger-soft)", color: "var(--text)" }}>
                        mdx error — {previewError}
                      </div>
                    ) : (
                      <div className="article" style={{ fontSize: "0.95rem" }}>
                        {previewNode}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {view === "split" && (
                <div className="flex items-center gap-2 border-t border-line bg-surface px-[11px] py-1.5 font-mono text-[0.64rem] text-ink-muted">
                  mdx left, live render right — preview uses the same renderer as the published page
                </div>
              )}
            </div>
          </div>
        </div>

        {/* right: meta drawer */}
        <div className="sticky top-20 flex flex-col gap-[18px]">
          <div className="rounded-lg border border-line bg-surface-raised p-[18px] shadow-e1">
            <div className="mb-3.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">meta</div>
            <div className="flex flex-col gap-[11px]">
              <label className="flex cursor-pointer items-center gap-2.5 text-[0.88rem]">
                <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} style={{ accentColor: "var(--accent)", width: 17, height: 17 }} />
                feature on home
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-[0.88rem]">
                <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} style={{ accentColor: "var(--accent)", width: 17, height: 17 }} />
                pin in writing index
              </label>
              <div className="border-t border-line pt-[11px]">
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">category</div>
                <select className="adm-in w-full font-mono text-[0.8rem]" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                  <option value="">none</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="border-t border-line pt-[11px]">
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">tags</div>
                <div className="flex flex-wrap gap-1.5">
                  {tags
                    .filter((t) => tagIds.includes(t.id))
                    .map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTagIds((ids) => ids.filter((x) => x !== t.id))}
                        title="remove"
                        className="cursor-pointer rounded-sm border-0 px-[9px] py-1 font-mono text-[0.72rem]"
                        style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
                      >
                        {t.name} ×
                      </button>
                    ))}
                </div>
                <div className="mt-2 flex gap-1.5">
                  <input
                    className="adm-in min-w-0 flex-1 px-2 py-1.5 font-mono text-[0.72rem]"
                    placeholder="+ add tag"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void addTag();
                      }
                    }}
                    list="all-tags"
                  />
                  <datalist id="all-tags">
                    {tags.map((t) => (
                      <option key={t.id} value={t.name} />
                    ))}
                  </datalist>
                </div>
              </div>
              <div className="border-t border-line pt-[11px]">
                <div className="mb-1.5 text-[0.78rem] text-ink-muted">cover image url</div>
                <input className="adm-in w-full font-mono text-[0.72rem]" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="https://…/covers/…" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* sticky action bar */}
      <div className="glass sticky bottom-0 -mx-8 mt-7 flex items-center gap-3 border-t border-line px-8 py-3.5 max-md:-mx-4 max-md:px-4">
        <span className="font-mono text-[0.72rem] text-ink-muted">{saveLabel}</span>
        <div className="ml-auto flex gap-2.5">
          {published && slug && (
            <a href={`/writing/${slug}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              view live
            </a>
          )}
          <button type="button" className="btn btn-secondary" disabled={busy || !title.trim()} onClick={() => void doSave(buildDraft()).then((ok) => ok && fire({ title: "draft saved.", body: "autosave has it from here.", variant: "warn" }))}>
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

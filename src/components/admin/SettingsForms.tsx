"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ToastView, useToast } from "@/components/admin/Toast";
import { saveSingleton } from "@/app/(admin)/admin/actions";
import type { AboutPage, NowPage, SiteSettings, UsesPage } from "@/lib/types";

// Settings — grouped forms, one save per group + toast (Admin.dc.html
// §settings). Also edits the about/now/uses singletons so every public
// surface is authorable without touching code (§3.5).
//
// Deep-nested jsonb (experience/values/uses groups) is edited as JSON in a
// mono textarea for v1 — validated before save, structured editors later.

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-[18px] rounded-lg border border-hairline bg-page p-6 shadow-card">
      <h3 className="m-0 mb-4 font-serif text-[1.05rem] font-semibold">{title}</h3>
      <div className="flex flex-col gap-3.5">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[0.82rem] font-semibold">{label}</label>
      {children}
    </div>
  );
}

function JsonField({
  label,
  hint,
  value,
  onChange,
  rows = 6,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  let invalid = false;
  try {
    JSON.parse(value);
  } catch {
    invalid = true;
  }
  return (
    <div>
      <label className="mb-1.5 block text-[0.82rem] font-semibold">{label}</label>
      <textarea
        className="adm-in w-full resize-y font-mono text-[0.72rem] leading-[1.6]"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={invalid ? { borderColor: "var(--state-danger)" } : undefined}
      />
      <div className="mt-1 font-mono text-[0.66rem]" style={{ color: invalid ? "var(--state-danger)" : "var(--fg-45)" }}>
        {invalid ? "invalid json — fix before saving" : hint}
      </div>
    </div>
  );
}

export function SettingsForms({
  settings,
  about,
  now,
  uses,
}: {
  settings: SiteSettings | null;
  about: AboutPage | null;
  now: NowPage | null;
  uses: UsesPage | null;
}) {
  const router = useRouter();
  const { toast, fire } = useToast();
  const [pending, startTransition] = useTransition();

  // ---- site group ----
  const [siteName, setSiteName] = useState(settings?.site_name ?? "siddhant · 27");
  const [description, setDescription] = useState(settings?.description ?? "");
  const [tagline, setTagline] = useState(settings?.tagline ?? "");
  const [statusLine, setStatusLine] = useState(settings?.status_line ?? "");
  const [nowLine, setNowLine] = useState(settings?.now_line ?? "");
  const [email, setEmail] = useState(settings?.email ?? "");
  const [github, setGithub] = useState(settings?.socials?.github ?? "");
  const [linkedin, setLinkedin] = useState(settings?.socials?.linkedin ?? "");
  const [x, setX] = useState(settings?.socials?.x ?? "");
  const [resumeUrl, setResumeUrl] = useState(settings?.resume_url ?? "");
  const [defaultTheme, setDefaultTheme] = useState(settings?.default_theme ?? "system");
  const [newsletter, setNewsletter] = useState(settings?.newsletter ?? true);

  // ---- about group ----
  const [aboutBody, setAboutBody] = useState(about?.body ?? "");
  const [pullQuote, setPullQuote] = useState(about?.pull_quote ?? "");
  const [interests, setInterests] = useState(about?.interests ?? "");
  const [aboutResume, setAboutResume] = useState(about?.resume_url ?? "");
  const [experience, setExperience] = useState(JSON.stringify(about?.experience ?? [], null, 2));
  const [education, setEducation] = useState(JSON.stringify(about?.education ?? [], null, 2));
  const [values, setValues] = useState(JSON.stringify(about?.values ?? [], null, 2));

  // ---- now group (structured blocks) ----
  const [blocks, setBlocks] = useState(now?.blocks ?? []);
  const [location, setLocation] = useState(now?.location ?? "");

  // ---- uses group ----
  const [usesGroups, setUsesGroups] = useState(JSON.stringify(uses?.groups ?? [], null, 2));

  const save = (table: Parameters<typeof saveSingleton>[0], fields: Record<string, unknown>, label: string) =>
    startTransition(async () => {
      const res = await saveSingleton(table, fields);
      if (res.ok) {
        fire({ title: `${label} saved.`, body: "public pages revalidated." });
        router.refresh();
      } else {
        fire({ title: "couldn't save.", body: res.error, variant: "error" });
      }
    });

  const parseOr = (json: string): unknown | undefined => {
    try {
      return JSON.parse(json);
    } catch {
      fire({ title: "invalid json.", body: "fix the highlighted field first.", variant: "error" });
      return undefined;
    }
  };

  return (
    <div className="max-w-[640px]">
      <Card title="site">
        <Field label="site name"><input className="adm-in w-full" value={siteName} onChange={(e) => setSiteName(e.target.value)} /></Field>
        <Field label="hero headline (tagline)"><input className="adm-in w-full" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="hey, i'm siddhant. i build …" /></Field>
        <Field label="description (hero intro + meta description)">
          <textarea className="adm-in w-full resize-y" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <div className="grid grid-cols-2 gap-3.5">
          <Field label="status line (hero eyebrow)"><input className="adm-in w-full font-mono text-[0.8rem]" value={statusLine} onChange={(e) => setStatusLine(e.target.value)} placeholder="builder · new delhi" /></Field>
          <Field label="currently line (pulse)"><input className="adm-in w-full font-mono text-[0.8rem]" value={nowLine} onChange={(e) => setNowLine(e.target.value)} placeholder="currently — …" /></Field>
        </div>
        <Field label="contact email"><input className="adm-in w-full font-mono text-[0.85rem]" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <div className="grid grid-cols-3 gap-3.5 max-md:grid-cols-1">
          <Field label="github"><input className="adm-in w-full font-mono text-[0.72rem]" value={github} onChange={(e) => setGithub(e.target.value)} placeholder="https://github.com/…" /></Field>
          <Field label="linkedin"><input className="adm-in w-full font-mono text-[0.72rem]" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} /></Field>
          <Field label="x"><input className="adm-in w-full font-mono text-[0.72rem]" value={x} onChange={(e) => setX(e.target.value)} /></Field>
        </div>
        <Field label="resume url"><input className="adm-in w-full font-mono text-[0.72rem]" value={resumeUrl} onChange={(e) => setResumeUrl(e.target.value)} /></Field>
        <div className="flex items-center gap-6">
          <Field label="default theme">
            <select className="adm-in font-mono text-[0.82rem]" value={defaultTheme} onChange={(e) => setDefaultTheme(e.target.value)}>
              <option value="system">follow system</option>
              <option value="light">light</option>
              <option value="dark">dark</option>
            </select>
          </Field>
          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[0.88rem]">
            <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} style={{ accentColor: "var(--foreground)", width: 17, height: 17 }} />
            newsletter signups
          </label>
        </div>
        <div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={pending}
            onClick={() =>
              save(
                "site_settings",
                {
                  site_name: siteName,
                  description,
                  tagline: tagline || null,
                  status_line: statusLine || null,
                  now_line: nowLine || null,
                  email: email || null,
                  socials: { ...(github && { github }), ...(linkedin && { linkedin }), ...(x && { x }) },
                  resume_url: resumeUrl || null,
                  default_theme: defaultTheme,
                  newsletter,
                },
                "site settings",
              )
            }
          >
            save site settings
          </button>
        </div>
      </Card>

      <Card title="about page">
        <Field label="story · mdx">
          <textarea className="adm-in w-full resize-y font-mono text-[0.8rem] leading-[1.6]" rows={8} value={aboutBody} onChange={(e) => setAboutBody(e.target.value)} />
        </Field>
        <Field label="pull quote"><textarea className="adm-in w-full resize-y" rows={2} value={pullQuote} onChange={(e) => setPullQuote(e.target.value)} /></Field>
        <Field label="off-screen / interests"><textarea className="adm-in w-full resize-y" rows={2} value={interests} onChange={(e) => setInterests(e.target.value)} /></Field>
        <Field label="resume url"><input className="adm-in w-full font-mono text-[0.72rem]" value={aboutResume} onChange={(e) => setAboutResume(e.target.value)} /></Field>
        <JsonField label="experience" hint='[{"range":"2024 — now","role":"…","note":"…"}]' value={experience} onChange={setExperience} />
        <JsonField label="education" hint='[{"range":"2021 — 25","school":"…","note":"…"}]' value={education} onChange={setEducation} rows={4} />
        <JsonField label="values" hint='[{"title":"ship, then learn.","note":"…"}]' value={values} onChange={setValues} />
        <div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={pending}
            onClick={() => {
              const exp = parseOr(experience);
              const edu = parseOr(education);
              const val = parseOr(values);
              if (exp === undefined || edu === undefined || val === undefined) return;
              save(
                "about_page",
                {
                  body: aboutBody || null,
                  pull_quote: pullQuote || null,
                  interests: interests || null,
                  resume_url: aboutResume || null,
                  experience: exp,
                  education: edu,
                  values: val,
                },
                "about",
              );
            }}
          >
            save about
          </button>
        </div>
      </Card>

      <Card title="now page">
        <Field label="location"><input className="adm-in w-full" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="new delhi" /></Field>
        {blocks.map((b, i) => (
          <div key={i} className="rounded-md border border-hairline bg-panel p-3">
            <div className="mb-2 flex items-center gap-2">
              <input
                className="adm-in flex-1 py-1.5 font-mono text-[0.8rem]"
                value={b.title}
                placeholder="building / learning / reading / focus / goals"
                onChange={(e) => setBlocks((bs) => bs.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
              />
              <button type="button" className="adm-rowbtn" title="remove" onClick={() => setBlocks((bs) => bs.filter((_, j) => j !== i))}>
                ×
              </button>
            </div>
            <textarea
              className="adm-in w-full resize-y text-[0.85rem]"
              rows={2}
              value={b.body}
              onChange={(e) => setBlocks((bs) => bs.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)))}
            />
          </div>
        ))}
        <div className="flex gap-2.5">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setBlocks((bs) => [...bs, { title: "", body: "" }])}>
            + add block
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={pending}
            onClick={() =>
              save(
                "now_page",
                {
                  blocks: blocks.filter((b) => b.title.trim() || b.body.trim()),
                  location: location || null,
                  last_updated: new Date().toISOString().slice(0, 10),
                },
                "now",
              )
            }
          >
            save now page
          </button>
        </div>
      </Card>

      <Card title="uses page">
        <JsonField
          label="groups"
          hint='[{"group":"hardware","items":[{"name":"…","note":"…"}]}]'
          value={usesGroups}
          onChange={setUsesGroups}
          rows={10}
        />
        <div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={pending}
            onClick={() => {
              const groups = parseOr(usesGroups);
              if (groups === undefined) return;
              save("uses_page", { groups }, "uses");
            }}
          >
            save uses
          </button>
        </div>
      </Card>

      <ToastView toast={toast} />
    </div>
  );
}

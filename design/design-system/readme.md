# siddhant · 27 — Design System

A warm, personal design system for **siddhant's** personal site + admin. Claude-inspired
in temperature (paper, charcoal, a serif with personality) but its own thing: a
**burnt-ochre ember** accent, **Fraunces** on display, and a recurring **dot** that closes
the signature and marks every section. Light and dark are designed as equal partners, not
one as an afterthought.

## Sources

- `uploads/design-system.html` — a complete, self-contained living styleguide (the ground
  truth for every token, component, and pattern in this project). All values below are
  copied verbatim from it, not rounded or snapped to a grid.

No codebase, Figma, or logo files were provided beyond that HTML. The brand mark is
type-only (see Iconography) — no drawn logo exists, so none was invented.

---

## Content fundamentals

The voice is a **builder's lowercase**: quiet, technical, a little wry. Copy is written as if
siddhant is talking to another engineer.

- **Casing:** UI copy and headings are frequently **all-lowercase** ("recent writing",
  "no posts yet", "all projects →"). Sentence case appears in prose; TITLE CASE is avoided.
  Metadata (dates, tags) is lowercase mono.
- **Person:** mostly first-person and imperative — "hey, i'm siddhant", "start the first
  one", "Write a post". Errors address the reader plainly: "couldn't load projects… retry
  or check your connection."
- **Tone:** declarative and confident, occasionally aphoristic ("build the depth first. the
  equity follows the skill, not the other way round."). No hype, no marketing gloss.
- **Emoji:** none. The only glyphs used decoratively are the ember dot `●`, arrows `→`, and
  check `✓`. See Iconography.
- **Metadata style:** dates read `2026 · jun`, reading time `4 min read`, always in
  JetBrains Mono. The mono face is a deliberate dev-credible signal.
- **Examples of real copy:** "offline on-device AI tutor — gemma running fully local, no
  backend." · "what i learned wiring gemma to run fully offline" · "the archive fills up as
  you write."

---

## Visual foundations

- **Palette / vibe:** warm throughout — paper `#FAF8F3` and warm ink `#23201B` in light;
  charcoal `#201E1B` and bone `#EDE8DE` in dark. The single accent is a burnt-ochre ember
  (`#BC6817` light / `#E4913F` dark). **Keep the ember to ~10% of any screen.** No cool
  greys anywhere — even shadows are warm-tinted.
- **Type:** Fraunces (display, used with restraint), Inter (body/ui), JetBrains Mono (all
  metadata + code). Display tracking is tight (`-0.03em`); headings `-0.015em`; meta is
  loosely tracked uppercase mono.
- **Spacing:** 4px base scale (`--sp-1`…`--sp-10`). Section rhythm is 96px desktop / 56px
  mobile. Reading measure capped at 68ch.
- **Backgrounds:** solid warm fills, no photography. The only "imagery" is soft radial
  ember glows behind glass panels and card covers
  (`radial-gradient(circle, var(--accent-soft), transparent)`). No repeating patterns, no
  full-bleed photos, no noise/grain.
- **Corner radii:** always soft — `--r-sm 6`, `--r-md 10`, `--r-lg 16`, `--r-full`. Never
  sharp 0-radius corners.
- **Cards:** `1px solid var(--border)`, radius `--r-lg`, background `--surface-raised`,
  resting shadow `--e1`. On hover they lift `translateY(-2px)` and deepen to `--e2`. Project
  cards carry a radial-glow "cover" strip on top.
- **Shadows / elevation:** three warm-tinted steps — `--e1` cards, `--e2` hover, `--e3`
  modals/command-palette. No harsh grey drop shadows.
- **Glass / blur:** `blur(16px) saturate(140%)` with a translucent bg + hairline border.
  Used ONLY on the sticky nav, command palette, and toasts — **never over body text**, and
  always with a solid fallback.
- **Borders:** hairline `1px` in `--border` / `--border-strong`. The signature section
  eyebrow is an ember dot with a 4px `--accent-soft` halo.
- **Motion:** subtle and tasteful, three durations — `120ms` (hover/press/toggle), `200ms`
  (most transitions), `320ms` (theme swap / reveal). Easing `cubic-bezier(0.4,0,0.2,1)`.
  Cards lift on hover; buttons `translateY(1px)` on press; theme cross-fades. All motion
  respects `prefers-reduced-motion`.
- **Hover states:** cards/buttons lift + gain shadow; ghost buttons fill with `--accent-soft`
  and text goes `--accent-strong`; links reveal an underline left-to-right.
- **Press states:** `translateY(1px)` (buttons) — a small physical push, no color change.
- **Focus:** `0 0 0 3px var(--ring)` ember focus ring on interactive elements.
- **Transparency / blur usage:** reserved for chrome (nav/cmdk/toast) and the reading-scrim
  behind the command palette overlay.

---

## Iconography

- **No icon library / icon font.** Icons are hand-inlined **SVG strokes** on a 24×24 grid,
  `stroke="currentColor"`, `stroke-width="2"`, no fill — a Lucide/Feather-style outline look.
  Seen in the styleguide: search (magnifier), sun, moon, plus.
- **Glyphs as icons:** the ember dot `●` (section marker + status), arrows `→`, check `✓`.
  These carry more of the "iconographic" load than SVGs do.
- **No emoji.** No PNG/raster icons.
- **Recommendation for consumers:** for any icon not present in the source, use **Lucide**
  (matches the 24×24 / stroke-2 / currentColor style exactly). This is a documented
  substitute, not something present in the original — flagged here.
- **No brand logo file exists.** The mark is type-only: the `Signature` component (Sacramento
  "siddhant" + two-tone Fraunces-900 "27."). Render the brand name in type wherever a logo
  would go; do not draw or reconstruct a mark.

---

## Index / manifest

Root:
- `styles.css` — entry point (imports only).
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible wrapper.

Foundation specimen cards live alongside the tokens (Design System tab groups: Type, Colors,
Spacing, Brand).

### Components

Namespace `Siddhant27DesignSystem_8f0d9d` (see `check_design_system` for the current hash).
Grouped under `components/<group>/`:

- **brand** — `Signature` (lockup + 27 tile), `Icon` (outline glyph set).
- **buttons** — `Button`, `IconButton`, `TextLink`.
- **data-display** — `Tag`, `Badge`, `StatusDot`.
- **cards** — `ProjectCard`, `PostRow`, `Milestone`, `Blockquote`.
- **forms** — `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`.
- **feedback** — `Toast`, `EmptyState`, `ErrorBox`, `Skeleton`.
- **code** — `CodeBlock` (+ `Kw`, `Str`, `Num`, `Com`, `Fn` syntax spans).
- **navigation** — `Toc`, `CommandPalette`.

**Intentional additions** (not literal in the source, added for reuse): `Icon` — the source
hand-inlines SVGs with no wrapper; `Icon` packages that exact 24/stroke-2/currentColor style
into one API. `TextLink`, `Field`, `Select`, `Skeleton` formalise patterns the source shows
inline. Everything else maps 1:1 to a component in `uploads/design-system.html`.

### UI kit

`ui_kits/personal-site/` — home, writing index, post reader, projects, and admin editor,
composed from the components above.

### Templates

`templates/post-page/` — a branded long-form post page (glass nav, article header, prose,
pull quote, code block) that consuming projects can copy and edit. `SKILL.md` (root) wraps the
whole system as a downloadable Agent Skill.

---

## Font substitution note

All four families (Fraunces, Inter, JetBrains Mono, Sacramento) are the **real** fonts and are
Google-hosted; they load via a remote `@import` in `tokens/fonts.css`. No binaries were
shipped. If you need self-hosted files, ask and they can be added.

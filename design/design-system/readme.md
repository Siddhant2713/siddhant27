# Portfolio Design System

A design system extracted from **`Siddhant2713/rbp-portfolio_skill`** — a Next.js 16 personal-portfolio template built around a WebGL flow-field backdrop, a magnetic morphing portrait, Lenis smooth scroll and a strict black-and-white palette. The template markets itself as a "brand-ready scaffold" for individual designers and engineers, published under the name **React Bits Pro**.

There is one product surface: a three-route marketing site — **Home**, **Projects**, **About** — plus a contact card that closes every page.

## Sources

- GitHub: <https://github.com/Siddhant2713/rbp-portfolio_skill> (branch `main`) — the sole source. Read `app/globals.css` for tokens, `components/**` for every component, `app/**/page.tsx` for page composition. Explore it further before building anything ambitious on this system; it carries interaction detail (Matter.js physics, Lenis, view-transition theme reveal) that this system documents but does not fully reimplement.
- No Figma file, no slide deck, no brand guidelines were supplied.

### No logo exists
The repo ships `app/icon.svg` / `app/apple-icon.svg`, but both are generic placeholder favicons (a blue rounded square with three white lines) — not a brand mark. They are kept in `assets/` as `*-placeholder.svg` for reference only. **Where a logo would go, set the site or person's name in Fraunces.** Nothing has been drawn or invented.

## Content fundamentals

The voice is a person talking, not a company. First person singular throughout: "I'm always open to discussing new projects", "a look at the work I'm proud to have shipped". The reader is addressed as *you* only in the hero subtitle's implied sense — mostly the copy just describes what the author does.

- **Casing:** sentence case everywhere — headings, buttons, labels. Never title case, never all-caps. Exception: product names keep their own casing ("LOOM", "shadcn/ui", "Next.js").
- **Punctuation:** curly apostrophes (`I&rsquo;m`, `Let&rsquo;s`). En dashes for date ranges ("Mar 2024 – Present"). The template's own rules forbid em dashes and italics in headlines; commas and full stops carry the rhythm instead.
- **Headlines:** two lines maximum. Short and declarative — "My projects", "My recent work", "Let's connect", "Design engineer & AI enthusiast". `&` is preferred over "and" in headlines.
- **Leads:** one sentence, 30-35 characters wide, describing a feeling rather than a feature: "Independent engineer focused on interfaces that feel calm, considered, and quietly fast."
- **Project copy:** the `h3` is a full sentence, not a title — "A two week brand and product sprint for a creative studio." The paragraph below starts with "I designed…" / "I led…" and names the outcome. A meta line closes it: role, comma, year — "Design Engineer, 2024".
- **Buttons:** verb-first, 2-3 words. "Contact", "View My Work", "View all projects", "See projects", "Show 4 more", "Show less". (Note the inconsistency the source itself carries: "View My Work" is the only title-cased CTA.)
- **Emoji:** exactly one, ever — the waving hand in "Hey 👋, I'm Josh". Treat it as part of that specific string, not as a licence to use emoji elsewhere.
- **Vibe words the source keeps reaching for:** calm, considered, quietly, focused, thoughtful. The writing avoids superlatives and metrics language; when a number appears it's concrete ("cutting drop off in half").

## Visual foundations

**Palette.** Strict black and white. `#ffffff` / `#0a0a0a` invert wholesale in dark mode (`#0a0a0a` / `#fafafa`). There is no brand hue, no semantic red/green/amber. The only saturated colours in the entire product are (a) the focus ring, `#0066ff` light / `#3b82f6` dark, and (b) third-party brand colours on stack chips and experience tiles. Everything between black and white is expressed as *foreground at N% alpha* — `--fg-5` for borders, `--fg-65` for secondary text, `--fg-2` for panel tints. Learn that ladder and you have the system.

**Type.** Geist Sans for everything, Geist Mono available but unused in product UI, Fraunces for display. The serif appears only on section and page headlines and the About intro — never in body copy or UI. Every text node carries `letter-spacing: -0.02em` (`tracking-tight`); headline leading is 1.05, lead paragraphs 1.4, prose 1.7. Weights are 400/500/600 only — no bold, no light.

**Spacing and layout.** 4px scale. Content column 1100px, prose column 640px, polaroid strip 1248px; 24px gutters rising to 40px. Sections are separated by 80-112px. Top-of-page padding is unusually generous (176-240px) because the shader needs room to breathe. One fixed element: the 10px page-coloured **site frame** on the top, left and right edges with two 50px corner cutouts, hidden below 850px — the bottom edge stays open. The nav is the only other fixed element, floating 24px from the top, centre-aligned.

**Backgrounds.** No photography apart from the portrait pair, no illustration, no stock imagery. The background is a **WebGL flow-field shader**: a domain-warped noise field mixing `rgb(46 51 77)` into `rgb(140 97 82)`, rendered desaturated, with an aspect-correct radial fade baked into the fragment so it dissolves into `--background` rather than being masked by CSS. It appears twice — behind the top 900px of every page, and inside the contact card at a tighter scale with a radial ellipse mask at 45% opacity (25% in dark). The one repeating texture is a 10px dot grid at `--fg-15`, used as a placeholder surface.

**Corners and cards.** Radii run 8 / 12 / 14 / 16 / 24 / 26 / 32px plus full. Cards are the signature: a 32px-radius outer shell in `--background` with a 1px `--fg-8` hairline, 6px of padding, then a 26px-radius inner surface — a visible passe-partout band around media. Panels that group rows use a 32px radius with a 2% foreground tint and 24px-radius rows inside them, on `--background`. Border-only definition is the default; shadows are secondary.

**Shadows.** Two tiers, no more. Resting cards carry `0 1px 2px rgb(0 0 0 / 0.04)`; hovered cards go to `0 10px 20px -8px / 0.12` plus `0 4px 8px -4px / 0.08`. Dark mode uses the same geometry at 0.4-0.6 alpha. No inner shadows anywhere.

**Motion.** One curve does nearly everything: `cubic-bezier(0.22, 1, 0.36, 1)`. Durations ladder 200 / 250 / 300 / 350 / 400 / 500 / 550 / 700 / 800 / 900ms — hovers at 300-400ms, image zooms at 700ms, entrances at 800-900ms. Entrances are fade-up (12px) or scale-unblur (0.7 → 1 with a 20px blur burn-off). The nav indicator is the only spring (stiffness 380, damping 32). Content crossfades blur in and out (8px) rather than sliding. Nothing bounces, nothing overshoots on hover.

**Hover and press.** Cards lift 4px, gain one shadow tier and brighten their border to `--fg-14`; their image scales to 1.06. Secondary buttons tint their background to `--fg-4`; icon buttons move their glyph from `--fg-70` to full contrast and their border from `--fg-8` to `--fg-15`. Trailing arrows nudge 2px right. **There are no press states** — no scale-down, no colour flip; the source relies on hover plus a 2px-offset `#0066ff` focus ring. Everything clickable gets `cursor: pointer`.

**Transparency and blur.** Deliberately rationed. The template's own rule: no `backdrop-blur` except the collapsed-experience fade (10px blur under a linear mask). Fades are protection *gradients* — masked shader edges, mask-image collapse fades — never opaque capsules over content.

**Imagery vibe.** Cool, low-contrast, desaturated. The shader is greyscaled; portraits are neutral webp on a plain background; project mockups are borrowed Dribbble frames sitting inside a `--fg-5` well with a hairline ring. No grain, no duotone, no colour grading.

## Iconography

**Lucide** is the icon system — the source imports `lucide-react` for every glyph it draws: `ArrowRight`, `Mail`, `Copy`, `Check`, `ChevronDown`, `RotateCcw`, `Sun`, `Moon`, plus the project-card marks `Sparkles`, `Compass`, `LineChart`, `Wand2`, `Layers`, `Bot`. Default stroke width 2 (2.5 for the social mail glyph and the reset button), 16px in buttons and nav, 14px inside 32px tiles. Lucide is not vendored in the repo, so the `Icon` component here fetches from the `lucide-static` CDN and inlines the SVG so it inherits `currentColor` — **a substitution of delivery mechanism, not of icon set.**

Three other sources appear:
- Two brand SVGs are vendored and copied here: `assets/icons/linkedin.svg`, `assets/icons/x.svg`, rendered at 14px and inverted in dark mode.
- Company, school and stack marks load live from `cdn.simpleicons.org/<slug>` at 20-24px, with one `svgl.app` override for Figma.
- One unicode character is used as a glyph: the `&bull;` separator at `--fg-30` between a role and its date range. Emoji: only the hero's waving hand.

No icon font, no sprite sheet, no PNG icons.

## Index

| Path | What it is |
|---|---|
| `styles.css` | The one stylesheet consumers link — `@import`s only |
| `tokens/` | `fonts`, `colors`, `typography`, `spacing`, `radii`, `shadows`, `motion`, `base` |
| `assets/` | Portrait pair (webp), LinkedIn + X SVGs, placeholder favicons |
| `guidelines/` | 19 foundation specimen cards (Colors, Type, Spacing, Motion, Brand) |
| `components/` | React primitives, grouped below |
| `ui_kits/portfolio/` | Click-through recreation of the three-route site — see its README |
| `thumbnail.html` | Homepage tile |
| `SKILL.md` | Agent-Skills entry point |
| `github.md` | Upstream source association and sync record |

### Components

- `components/core/` — **Button**, **IconButton**, **Icon**, **Chip**, **Panel**, **ListRow**, **LogoTile**, **FramedCard**
- `components/navigation/` — **PillNav**, **SiteFrame**
- `components/content/` — **SectionHeading**, **ProjectCard**, **StackChip**, **PortraitMorph**, **PolaroidCard**
- `components/actions/` — **ContactButton**
- `components/decor/` — **ShaderBackdrop**, **DottedPattern**

Each directory holds `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md` and one `@dsCard` HTML specimen.

### Intentional additions

The template is a page composition, not a component library — it has no `Button` or `Card` primitive; those styles live inline in the pages. The families above were factored out of that markup, so each maps to real source markup rather than to a generic design-system checklist. Three are genuine additions:

- **Icon** — a wrapper so Lucide glyphs work without the `lucide-react` npm package.
- **SectionHeading** — the headline + lead pair repeated identically on three pages.
- **FramedCard** — the outer/inner radius pair repeated by the hero portrait and contact card.

### Known gaps

- **Fonts are CDN-loaded, not vendored.** The source uses `next/font/google` for Geist, Geist Mono and Fraunces; no font binaries exist in the repo, so `tokens/fonts.css` imports the same three families from Google Fonts. These are the real families, not substitutes — but if you have licensed binaries, drop them in and swap the `@import` for `@font-face` rules.
- **Matter.js physics** (the About page's tumbling stack chips) and **Lenis smooth scroll** are documented but not reimplemented; `StackChip` renders as a static row.
- The **view-transition theme reveal** (a circular clip-path wipe from the toggle) is described in `tokens/motion.css` but the UI kit flips the class directly.

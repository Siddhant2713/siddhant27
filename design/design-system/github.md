repo: Siddhant2713/rbp-portfolio_skill
branch: main

## Last sync

date: 2026-08-25T00:00:00Z

### Updated in this project

- Rebuilt every page on the new Portfolio Design System (Geist + Fraunces, black-and-white alpha ladder).
- Adopted the repo's signature shell: 10px site frame, floating pill nav, WebGL flow-field backdrop.
- Added blur + scale scroll reveals and a single warm accent (#b06a4f) derived from the shader palette.
- Copy rewritten to the source's sentence-case, first-person voice.

## Screen map

| Screen | Built from |
|---|---|
| Home.dc.html | ui_kits/portfolio/HomeScreen.jsx, Shell.jsx, App.jsx |
| Projects.dc.html | ui_kits/portfolio/ProjectsScreen.jsx, components/content/ProjectCard.jsx |
| About.dc.html | ui_kits/portfolio/AboutScreen.jsx, components/content/{PolaroidCard,StackChip,PortraitMorph}.jsx |
| Writing.dc.html | components/core/{Panel,ListRow,LogoTile}.jsx |
| Post.dc.html | tokens/typography.css prose scale |
| Timeline.dc.html | components/core/Panel.jsx, tokens/spacing.css |
| Now.dc.html | components/core/{Panel,ListRow}.jsx |
| Uses.dc.html | components/content/StackChip.jsx, components/core/Panel.jsx |
| ProjectDetail.dc.html | components/core/FramedCard.jsx, components/decor/DottedPattern.jsx |
| Contact.dc.html | ui_kits/portfolio/Shell.jsx (ContactSection) |
| OGCard.dc.html | components/decor/ShaderBackdrop.jsx, tokens/typography.css |
| Admin.dc.html | components/core/{Panel,ListRow,Chip,Button}.jsx |

# Shreejalgiri — Personal Portfolio Website
## Implementation Plan (v1 — for approval)

> Note on two terms in the request: I've interpreted **"Telwin CSS"** as **Tailwind CSS**, and **"React beats component library"** as **React Bits** ([reactbits.dev](https://reactbits.dev)) — a modern, animation-heavy React/Next.js component library that fits the "creative, not-generic, dynamic" brief. Flag it now if you meant something else; everything below assumes these two.

---

## 1. Goals & Constraints (from your brief)

| Requirement | Decision |
|---|---|
| Framework | **Next.js** (App Router), not Vite |
| Styling | **Tailwind CSS** — no vanilla CSS |
| Component library | **React Bits** for animated/interactive UI pieces |
| Visual tone | Modern tech, creative, hand-crafted feel — explicitly *not* templated/"AI-made" looking |
| Motion | Highly dynamic and animated throughout, not just fade-ins |
| Images | **None.** Entirely typographic/graphic/generative visuals (shapes, gradients, canvas/SVG, code-like textures) |
| Font | **Poppins** as primary typeface — avoid default AI-site fonts (Inter, Roboto, generic system stacks) |
| Color palette | Light/white based, avoid **purple, yellow, pink** entirely |
| Content sections | Skills: video editing, graphic design; Interests: robotics, mechatronics |
| SEO | Canonical tag → `https://shreejalgiri.com.np`, full meta/OG/Twitter tags, structured data, E-E-A-T signals, Core Web Vitals / PageSpeed optimization |
| Domain reference | Every page canonically points back to `shreejalgiri.com.np` |

---

## 2. Tech Stack

- **Next.js 14+ (App Router, TypeScript)**
- **Tailwind CSS** (with `tailwindcss-animate` plugin for utility-driven motion)
- **React Bits** — selectively imported components (text animations, cursor effects, animated backgrounds, interactive cards)
- **Framer Motion** — for scroll-triggered reveals, page transitions, staggered lists (React Bits itself is often built on top of this, so it's a natural pairing)
- **GSAP + ScrollTrigger** (optional, for a few signature "wow" moments — e.g. a robotics-themed scroll sequence) — used sparingly to keep bundle size sane
- **Lucide React** for icons (clean, modern line icons — not cartoonish, fits "tech" tone)
- **next-seo** or native Next.js Metadata API for SEO (native API preferred — fewer deps, better with App Router)
- **next-sitemap** for sitemap.xml + robots.txt generation
- Deployment target: Vercel (best-in-class for Next.js Core Web Vitals) — confirm hosting preference

---

## 3. Visual Direction (making it *not* look AI-generated)

Generic AI portfolio sites tend to share tells: centered hero + gradient blob + Inter font + purple/violet accent + generic 3-card grid. We deliberately steer away from every one of those:

- **Font:** Poppins across all weights (300–700), used with intentional oversized display type for section headers — geometric, confident, not the "safe" default.
- **Color system (no purple/yellow/pink):**
  - Base: Off-white / paper white (`#FAFAF8` or similar, not pure `#FFFFFF` — softer, more "designed")
  - Ink: Near-black (`#0D0D0D`) for text, not pure black
  - Primary accent: **Electric blue / cyan-teal** (tech, robotics-coded) — e.g. `#0EA5E9`–`#06B6D4` range
  - Secondary accent: **Signal green** (circuit-board / mechatronics association) — e.g. `#22C55E` / lime-green, used sparingly
  - Optional tertiary: warm graphite/orange-adjacent neutral for contrast highlights (not yellow — closer to burnt amber, used minimally if at all)
- **Layout language:** Asymmetric grids, off-center hero, marquee/ticker strips, split-screen sections — avoid the centered-hero-with-blob cliché.
- **Texture instead of photos:** since no images are allowed, generate visual interest via:
  - Animated SVG line-art (circuit traces, gear/servo motifs for robotics section)
  - Canvas-based generative backgrounds (particle fields, grid distortion on mouse move)
  - Custom cursor interactions
  - Marquee text bands (skills scrolling horizontally)
  - Code-editor-styled panels (mimicking a terminal/IDE aesthetic for the tech feel)
- **Micro-interactions everywhere:** magnetic buttons, hover-distort text, animated underlines, scroll-linked counters, section-transition wipes.

---

## 4. Site Structure / Sections

1. **Navbar** — sticky, minimal, with animated active-state indicator + smooth-scroll anchors
2. **Hero** — name, animated role-title text-cycler (e.g. "Video Editor / Graphic Designer / Robotics Enthusiast" typewriter or morph effect), animated background canvas, scroll-cue
3. **About** — short bio, framed as a terminal/IDE-style card or annotated statement, reinforcing E-E-A-T (real name, real focus areas, first-person authority)
4. **Skills** — categorized (Video Editing, Graphic Design, Robotics & Mechatronics, tools/software used) — presented as animated skill bars, marquee tag-clouds, or interactive hover cards rather than static icon grids
5. **Interests / Robotics & Mechatronics focus** — a distinct signature section, e.g. an animated "circuit path" scroll narrative built with GSAP/SVG, describing projects/interest areas
6. **Experience / Projects** *(placeholder structure — content TBD from you)* — timeline or card-stack layout with reveal animations
7. **Contact / Footer** — animated form or contact links, social links, footer with canonical site reference and current year

*(Exact project/experience content — I don't have specifics yet; plan assumes placeholder sections you'll fill in before launch, or you can supply content now.)*

---

## 5. SEO & Performance Plan

**Metadata & structured data**
- Per-page Next.js `generateMetadata` with title, description, `alternates.canonical` set to `https://shreejalgiri.com.np` (and equivalent path for any sub-pages)
- Open Graph + Twitter Card tags
- `<link rel="canonical">` on every route pointing to the corresponding `shreejalgiri.com.np` URL
- JSON-LD structured data: `Person` schema (name, jobTitle/knowsAbout: video editing, graphic design, robotics, mechatronics, sameAs: social links) — this is a direct **E-E-A-T** lever (Experience/Expertise/Authoritativeness/Trust) since it explicitly tells Google who you are and what you're credible in
- `robots.txt` + `sitemap.xml` via `next-sitemap`
- Favicon, `manifest.json` for PWA-lite metadata

**E-E-A-T specifically**
- First-person authored bio (not generic marketing copy) signaling genuine expertise
- Consistent NAP-style identity signals (name spelled consistently, same across schema/meta/content)
- Outbound `sameAs` links to any real profiles (LinkedIn, GitHub, Behance/YouTube for video/graphic work) if you want them included — confirm which profiles to link
- Semantic HTML (proper heading hierarchy, `<main>`, `<article>`/`<section>` landmarks) so crawlers parse authorship/topic clearly

**Performance (Core Web Vitals / PageSpeed)**
- No images → naturally removes the #1 LCP/weight offender; all visuals via SVG/canvas/CSS (lightweight)
- `next/font` for Poppins (self-hosted, zero layout shift, no external Google Fonts request)
- Code-splitting: heavy animation libraries (GSAP) lazy-loaded per-section via dynamic `import()`, not in the main bundle
- Respect `prefers-reduced-motion` for accessibility + to avoid unnecessary JS work on constrained devices
- Tailwind's JIT purge keeps CSS bundle minimal
- Static generation (SSG) for all pages — no unnecessary server round-trips
- Target Lighthouse: 90+ Performance, 100 SEO, 100 Best Practices

---

## 6. Build Phases

1. **Scaffold** — Next.js + TypeScript + Tailwind + ESLint setup, install React Bits/Framer Motion/GSAP, configure `next/font` (Poppins), base color tokens in `tailwind.config`
2. **Design system pass** — typography scale, color tokens, spacing, base animated primitives (buttons, section wrapper with reveal-on-scroll)
3. **Section build-out** — Navbar → Hero → About → Skills → Robotics/Interests → Projects → Contact/Footer, one at a time with animations wired in
4. **SEO layer** — metadata, canonical tags, JSON-LD, sitemap/robots
5. **Performance pass** — Lighthouse audit, font loading check, animation performance profiling, reduced-motion fallback
6. **Responsive + cross-browser check** — mobile/tablet/desktop, dark-mode consideration (optional — confirm if you want a dark mode toggle given the light/white-first direction)
7. **Final review with you → deploy**

---

## 7. Open Questions Before Coding Starts

1. Confirm **Tailwind CSS** and **React Bits** are the correct libraries (per my interpretation above).
2. Do you have actual **project/work samples** (video edits, design work, robotics projects) to list, or should Phase 1 ship with placeholder project entries?
3. Any real **social/profile links** (LinkedIn, GitHub, YouTube, Behance, Instagram) to include for the `sameAs` SEO schema and footer?
4. Should the site support a **dark mode toggle**, or strictly light/white as designed?
5. Single-page (scroll sections) or **multi-page** (separate routes for Projects, About, Contact)? Plan above assumes single-page with anchor nav — confirm.
6. Deploy target — **Vercel** (recommended for Next.js) or another host?

---

Once you approve this plan (and answer the open questions above, or tell me to proceed with the assumed defaults), I'll start coding the Next.js project.

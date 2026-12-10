# Reference portfolio analysis

Date of capture: 11 December 2026. Seven reference sites, analysed visually and technically to inform an original portfolio redesign. Nothing here is meant to be copied; descriptions are short and factual.

---

## 1. Method

**Tools.** Playwright MCP (Chromium) driven by one scripted pass per site, plus a second pass for keyboard focus, theme toggles and one mobile menu. Values were read with `getComputedStyle`, `document.fonts`, the CSSOM (custom properties on `:root`, `html`, `.dark`, `[data-theme]`), `document.scripts` and the Resource Timing API. Contrast ratios were calculated with the WCAG 2.x relative-luminance formula from the verified hex values.

**Viewports.** Desktop 1440 × 900 and mobile 390 × 844. On each viewport the script waited about 4 s, wheel-scrolled the whole page in 70 % steps (to trigger reveals and smooth-scroll libraries), returned to the top, then captured the top, ~33 % and ~66 % of the page. Desktop also has a frame taken 1.2 s after load (to catch loaders). Where a mobile menu button was found it was opened and captured. Screenshots: `portfolio-private/research/refs/<n>-<site>-<desktop|mobile>-<k>.png` (55 files, plus `-theme.png` and `-menu.png` extras).

**Interactions.** Hover was probed on the first visible nav link, button and card (computed style before and after a 0.7 s hover). Theme toggles were clicked on the four sites that have one. Mobile menus were opened on six sites (Tanzz has no hamburger). Tab was pressed three times on each desktop page to inspect focus styles.

**Labels.** VERIFIED = read from computed style, CSSOM, DOM or network timing. ESTIMATED = judged from a screenshot.

**Could not check.**
- No Lighthouse or Core Web Vitals run; "perceived performance" is from load timing and screenshots only.
- Transfer sizes come from Resource Timing on the first desktop load. Cross-origin files without `Timing-Allow-Origin` report 0 bytes, so every figure is a lower bound. Mobile loads reused the cache and are not comparable.
- Mobile was emulated by resizing the viewport in desktop Chromium (no touch events or mobile user agent), so touch-only behaviour was not tested.
- No screen-reader test. Accessibility notes are limited to what the DOM and screenshots show.
- Project case-study pages and modals were not opened (time budget); the CV modal and lightbox on site 6 were confirmed to exist in the DOM only.
- Animation timing is described from CSS transition values and before/after frames, not from video.

---

## 2. Site-by-site

### 2.1 Daffa Husen — daffahusen.vercel.app

**First impression.** A toy-brick world: a large photographic minifigure standing on a red button fills the first screen, with a "scroll to build" prompt. Loud, playful and memorable; it reads as a computer-engineering student with a sense of humour.

**Typography.** Display: Plus Jakarta Sans 800, uppercase, 48 px desktop / 32 px mobile (VERIFIED). Body: Work Sans 400, 16 px / 24 px, lead paragraph 18 px / 28.8 px (VERIFIED). Labels and nav use a novelty brick-lettering webfont layered over Space Mono, 12 px bold (VERIFIED). The novelty face is charming in the logo but tiring in nav and button labels (ESTIMATED).

**Colour.** Off-white #f9f9f9 with a dotted radial-gradient grid; ink #1a1c1c; brick red #af101a for primary buttons and the logo; yellow #ffd700 for active nav and section labels; footer solid red (all VERIFIED). A blue is used for some link hovers (class name only; value not captured).

**Layout.** Two-column card grid on desktop, single column on mobile. Neo-brutalist cards: 4 px solid ink border, 0 radius, hard offset shadow 6 px 6 px 0 (VERIFIED). Stat tiles (projects, years, technologies), a certifications grid with "view all" expansion, and skill filter tabs. The hero section is 2,873 px tall on desktop, which signals a pinned scroll sequence (VERIFIED height; pinning ESTIMATED from screenshots).

**Components.** Pill-free square buttons with icons from Material Symbols; "view details" buttons on education and experience cards; a floating yellow "top" brick; logo-and-date timeline cards with photo strips.

**Motion.** Lenis smooth scroll (VERIFIED `html.lenis`). Reveal classes (`reveal-left`, `reveal-pop` with stagger delays) use an overshooting spring curve, cubic-bezier(0.34, 1.6, 0.64, 1), 0.55–0.65 s (VERIFIED). Button hover lifts, rotates about 2° and grows the shadow from 4 px to 7 px in 0.22 s (VERIFIED). One `<canvas>` is present, consistent with an image-sequence hero (VERIFIED presence; purpose ESTIMATED).

**UX and accessibility.** Clear section order (about → education → experience → certificates → skills → projects → contact). The page is very long: 11,397 px desktop, 20,378 px mobile (VERIFIED). Desktop first load transferred at least 41 MB across 250 requests (VERIFIED lower bound), almost certainly the image frames; that is a serious mobile-data cost. The mobile menu button has no `aria-label` or `aria-expanded`; its name comes from the icon ligature text "menu"/"close" (VERIFIED). Default browser focus ring only. Contrast is strong: white on red 7.21:1, ink on yellow 12.2:1 (VERIFIED).

**Strengths.** A single, committed metaphor that ties to "building" things. Excellent contrast. Tactile hover feedback.
**Weaknesses.** Payload weight, page length, novelty type in UI text, theme overwhelms content.

| Token | Value | Status |
|---|---|---|
| Body font | Work Sans 400 16/24 | VERIFIED |
| Display | Plus Jakarta Sans 800, uppercase, -0.96 px tracking at 48 px | VERIFIED |
| Background / ink | #f9f9f9 / #1a1c1c | VERIFIED |
| Primary / highlight | #af101a / #ffd700 | VERIFIED |
| Card | 4 px #1a1c1c border, radius 0, shadow 6 px 6 px 0 | VERIFIED |
| Stack | Vite bundle, Tailwind-style classes, Lenis | VERIFIED |

### 2.2 Styfen Sagala — styfensagala.vercel.app

**First impression.** Swiss-poster minimalism with personality: a giant black uppercase name across the full width, ringed by floating pill tags (role, discipline, freelancer). A thin status bar along the bottom shows availability, location and today's date. Confident and current.

**Typography.** One family, Space Grotesk, loaded at 400–700 (VERIFIED). h1 201.6 px, weight 900 (synthesised; 900 is not loaded), line-height 0.7, letter-spacing -0.05 em (VERIFIED). h2 72 px / 900 / -3.6 px uppercase (VERIFIED). Nav 14 px bold, uppercase, +1.4 px tracking (VERIFIED). Body 16 px / 24 px (VERIFIED).

**Colour.** Pure black and white with neutral greys; the `:root` tokens match a shadcn/ui neutral set (background #fff, foreground #0a0a0a, muted-foreground #737373, border #e5e5e5) with a `.dark` mirror (VERIFIED). The projects band inverts to black (VERIFIED). Lime appears only inside project screenshots (ESTIMATED).

**Layout.** Full-bleed hero, then an about block, a long black "selected works" section (5,467 px, VERIFIED) with alternating text and device mock-ups, a "journey" timeline with outlined year numerals, and contact. Generous whitespace; editorial rather than bento.

**Components.** Pill tags; round icon buttons for sound, theme and language; "read case study" and "visit site" links; tech-stack chips; a guestbook drawer (reCAPTCHA script loaded, VERIFIED); small ghost-like mascots that wander along the bottom bar (ESTIMATED).

**Motion.** Theme switch animates colour over 0.3 s (VERIFIED transition). Pills appear to drift; a faint code-typing line runs under the hero (ESTIMATED). Hover probing of the primary button timed out because another layer covered it (VERIFIED), which suggests an overlay intercepting the pointer.

**UX and accessibility.** Theme toggle works (white ↔ near-black, VERIFIED). Language toggle (EN/ID) and audio toggle. Focus ring is the faint browser default at 50 % grey (VERIFIED). On mobile the floating pills overlap the name and collapse into a cluster (ESTIMATED from mobile-1). No `<footer>` landmark (VERIFIED). About 925 KB transferred (VERIFIED lower bound).

**Strengths.** Huge-type hero that still feels personal; disciplined monochrome; the status bar is a neat, honest "at a glance" device.
**Weaknesses.** Gimmick count (sound, mascots, guestbook); mobile hero collision; weight 900 is faux-bold.

| Token | Value | Status |
|---|---|---|
| Font | Space Grotesk 400–700 | VERIFIED |
| h1 | 201.6 px / 900 / lh 141 px / -10.08 px | VERIFIED |
| Light / dark bg | #ffffff / #0a0a0a | VERIFIED |
| Muted text | #737373 (4.74:1 on white) | VERIFIED |
| Radius token | 0.625 rem | VERIFIED |
| Stack | Next.js App Router (Turbopack chunks), Tailwind, Vercel Analytics | VERIFIED |

### 2.3 Fajar Nur Wahid — fajarnurwahid.com

**First impression.** The most refined of the seven. A design-tool metaphor: the load animation shows labelled multiplayer cursors ("Design", "Code", "Layout", "Motion") assembling the hero, then settles into a calm, ruled layout on warm paper. Experience entries are "layers", project slides are "frames".

**Typography.** A single variable font, Plus Jakarta Sans (200–800) (VERIFIED). Body 17 px / 27.2 px (VERIFIED). h1 132 px / 800 / -0.04 em; h2 78 px / 800; h3 40 px (VERIFIED). Italic accent words in section titles (ESTIMATED). Nav 14 px / 500 in muted grey (VERIFIED).

**Colour.** Two complete themes defined as tokens (VERIFIED):
- Light: bg #f7f5f1, ink #15120e, muted #6b665d, orange gradient buttons #ff7a45 → #f04e12.
- Dark: bg #090b09, ink #eef1e8, muted #8d948a, lime accent #c8f23d, blue #7ea2ff.
The accent changes with the theme (orange on light, lime on dark). The first visit loaded light and a later visit loaded dark after a toggle, so the choice appears to follow the system setting and be remembered (ESTIMATED).

**Layout.** A centred container with hairline rules that form a visible grid; CTAs sit in full-width cells of that grid, followed by a row of technology cells and a stats row (6 / 4 / 1). Projects are a sticky split: browser-frame mock-up left, metadata table (role, year, tags) right, with a "03 / 04" counter (ESTIMATED from screenshots). Large outlined section numerals in the background.

**Components.** Floating glass nav pill with ⌘K search (a dialog exists, VERIFIED), language switch, theme button and an orange "Contact" button. FAQ section. Experience cards with Figma-style selection handles on the active item.

**Motion.** Lenis (VERIFIED). Transitions are short and quiet: colour 0.2 s, buttons 0.35 s with a 0.12 s translate (VERIFIED); title transforms 0.6 s cubic-bezier(0.2, 0.8, 0.2, 1) (VERIFIED). Includes a `prefers-reduced-motion` rule (VERIFIED).

**UX and accessibility.** Best focus style of the set: 2 px solid lime outline (VERIFIED). Muted text 5.24:1 (VERIFIED). Weakness: white 16 px bold text on the orange gradient is 2.59:1 at the light end and 3.62:1 at the dark end (VERIFIED), failing AA for normal text. Lightest page: about 279 KB, 16 requests (VERIFIED). Astro (VERIFIED script path).

**Strengths.** One strong metaphor carried through every component; real token system; speed; restraint.
**Weaknesses.** Orange CTA contrast; the design-tool conceit only lands with people who know Figma.

| Token | Value | Status |
|---|---|---|
| Font | Plus Jakarta Sans Variable 200–800 | VERIFIED |
| Body | 17 px / 27.2 px | VERIFIED |
| Light bg / ink / muted | #f7f5f1 / #15120e / #6b665d | VERIFIED |
| Dark bg / accent | #090b09 / #c8f23d | VERIFIED |
| CTA | gradient #ff7a45 → #f04e12, white text | VERIFIED |
| Stack | Astro, Lenis, Cloudflare beacon | VERIFIED |

### 2.4 Tanzz — tanzz-portofoliobeta.vercel.app

**First impression.** Dark, high-fashion agency look: a three-line uppercase headline mixing solid and outlined letters, tiny grey body text and pill buttons. Polished but anonymous; it could belong to any studio.

**Typography.** Display: Space Grotesk 600–700, h1 145 px with -0.085 em tracking, line-height 0.82 (VERIFIED). Body and UI: Inter; paragraphs 13 px / 24.7 px; nav and buttons 10 px (VERIFIED). The 10 px UI text is too small to read comfortably (VERIFIED size; ESTIMATED effect).

**Colour.** Near-black #080808, off-white #eeeeea, greys #707070–#aaaaaa, cards #111111 with #353535 borders (VERIFIED). No accent colour at all.

**Layout.** Centred pill nav with icons; hero with headline left and CTAs right; projects as large rounded cards (radius 34 px, VERIFIED); "How I design" numbered process list; "Behind the work" about block with a monogram tile; a vertical journey timeline whose centre line shows a scroll-progress percentage (ESTIMATED from desktop-3).

**Components.** Status pill ("Available"); process rows 01–04; Font Awesome icons (VERIFIED fonts).

**Motion.** All transitions share one ease, cubic-bezier(0.16, 1, 0.3, 1), 0.35–0.68 s (VERIFIED `--ease`). Buttons move slightly towards the pointer on hover, a "magnetic" effect (VERIFIED small translate; ESTIMATED intent). Cards animate transform, opacity and blur on reveal (VERIFIED transition list). Has a reduced-motion rule (VERIFIED).

**UX and accessibility.** Focus outline is removed (`outline: none`, VERIFIED) with no replacement seen: keyboard users cannot see where they are. Nav text #707070 on #080808 at 10 px is 4.04:1 (VERIFIED), below AA for small text. The scroll-spy showed "Process" active while the page was at the top (ESTIMATED from desktop-1). No mobile menu: the pill nav shrinks to icons (VERIFIED no hamburger). Content language is Indonesian while the title is English (`lang="id"`, VERIFIED). Very light: about 36 KB, 6 requests, no framework (VERIFIED).

**Strengths.** Typographic drama; consistent easing; tiny payload.
**Weaknesses.** Illegible UI sizes, no focus states, generic "creative studio" voice, no personal evidence.

| Token | Value | Status |
|---|---|---|
| Display / body | Space Grotesk 600–700 / Inter 400–800 | VERIFIED |
| h1 | 145 px / 600 / lh 118.9 px / -12.3 px | VERIFIED |
| bg / text | #080808 / #eeeeea | VERIFIED |
| Card | #111111, 1 px #353535, radius 34 px | VERIFIED |
| Ease | cubic-bezier(.16, 1, .3, 1) | VERIFIED |
| Stack | Hand-written HTML/CSS/JS, Font Awesome | VERIFIED |

### 2.5 "Tito" — my-first-portfolio-six-gilt.vercel.app/en

**First impression.** A dark "tech" template: black-to-ember gradient, orange-to-red gradients, a wide geometric font everywhere, a framed portrait with a glowing ring, and a loading screen (an orange arc on black, VERIFIED in desktop-0).

**Typography.** Michroma for everything, including 16–18 px body copy (VERIFIED). h1 60 px / 700; h2 72 px / 700 (VERIFIED; Michroma ships only one weight, so 700 is synthesised). Wide display faces at paragraph size are slow to read (ESTIMATED).

**Colour.** Background #090909 (VERIFIED). Accent gradient #fa6e00 → #e60026 on buttons (VERIFIED). Headings in orange (lab value; about #f57c1f, ESTIMATED hex). Body grey (lab ≈ #9ca3af, ESTIMATED hex). Cards are 5 % white glass with a faint orange border (VERIFIED).

**Layout.** Centred hero with typewriter role line, service cards in a three-column grid, an animated "systems" diagram (nodes and lines around a "core" label), projects and skills. Six full-viewport (900 px) wrappers at the top suggest pinned scroll scenes (VERIFIED heights; pinning ESTIMATED).

**Components.** Glassy pill nav; social icon row; Hire / Download CV buttons; full-screen mobile menu in large type (VERIFIED screenshot). An EN language pill with a flag (VERIFIED button text).

**Motion.** GSAP, Lenis and a Framer-style `will-change` pattern detected (VERIFIED script/DOM hints). Custom cursor: `cursor: none` on body (VERIFIED). Card border brightens from 10 % to 40 % alpha on hover in 0.3 s (VERIFIED); buttons fade to 85 % opacity (VERIFIED).

**UX and accessibility.** `<html lang="">` is empty (VERIFIED). Hiding the system cursor harms precision and users of pointer accessibility settings. 49 console warnings on load (VERIFIED). Mobile page is 24,705 px long (VERIFIED). The mobile menu's lower items blur when scrolled (ESTIMATED). About 517 KB transferred (VERIFIED lower bound).

**Strengths.** Clear service framing; strong single accent.
**Weaknesses.** Template feel (gradient buttons, glow ring, typewriter, custom cursor, loader); unreadable body font; heavy motion for little content.

| Token | Value | Status |
|---|---|---|
| Font | Michroma 400 (all text) | VERIFIED |
| bg | #090909 | VERIFIED |
| Accent gradient | #fa6e00 → #e60026 | VERIFIED |
| Card | rgba(255,255,255,.05), radius 14 px | VERIFIED |
| Cursor | none (custom) | VERIFIED |
| Stack | Next.js App Router, Tailwind, GSAP, Lenis, Font Awesome 7 | VERIFIED |

### 2.6 Farhan Tajudin — farhantajudin.pages.dev

**First impression.** The closest analogue to the target student: a Malaysian diploma graduate with networking certificates. Clean, light, friendly. The hero's signature is an ID badge on a lanyard ("dev pass") with photo, CGPA, certificate count and status.

**Typography.** Poppins 300–900, all seven weights loaded (VERIFIED). h1 80 px / 800 / -0.04 em; h2 54.4 px / 800 (VERIFIED). Body 16 px / 25.6 px (VERIFIED). Eyebrow labels 12.5 px uppercase with +0.28 em tracking (VERIFIED). Typewriter subtitle (ESTIMATED).

**Colour.** Light: bg #f7f7f5, white cards (82 % alpha), text #111214, muted #6b6f76, line #e4e4e1, secondary accent #2f6bff (VERIFIED tokens). Dark: bg #070b14, text #f2f4f8, accent #2f6bff (VERIFIED). Background is a faint square grid with a blue spotlight that follows the pointer (`--sx/--sy`, `--grid-hi`, VERIFIED tokens; behaviour ESTIMATED).

**Layout.** Two-column hero (text left, badge right). Journey timeline with numbered institutions and award cards listing semester GPAs. Skills grouped by area with an icon tile grid. Projects as large numbered panels ("01 / 03") with a browser mock-up. Certificates section, contact form.

**Components.** Rounded pill nav with active pill; dark primary button with soft shadow; outline secondary; icon social buttons; floating AI chat bubble; CV modal and image lightbox (VERIFIED in DOM).

**Motion.** Reveals: opacity and transform 0.9 s cubic-bezier(0.2, 0.7, 0.2, 1) with 0.08 s steps (VERIFIED). Buttons lift 2 px in 0.25 s (VERIFIED). Theme transition 0.5 s (VERIFIED). Floating outline shapes in the background (ESTIMATED).

**UX and accessibility.** Theme toggle works and dark mode is well tuned (VERIFIED). Muted text 4.71:1 (passes AA, VERIFIED). Default focus ring only (VERIFIED). Many weights of one font is wasteful; about 2.2 MB transferred (VERIFIED lower bound). Mobile menu is a tidy dropdown card (VERIFIED screenshot).

**Strengths.** Credentials made visual (badge, GPA chips); honest, local context; good dark mode.
**Weaknesses.** Poppins plus lanyard plus AI bubble plus floating shapes reads as a 2024 template; decorative geometry adds noise.

| Token | Value | Status |
|---|---|---|
| Font | Poppins 300–900 | VERIFIED |
| Light bg / text / muted | #f7f7f5 / #111214 / #6b6f76 | VERIFIED |
| Dark bg / accent | #070b14 / #2f6bff | VERIFIED |
| Radius | 18 px token; buttons 10 px | VERIFIED |
| Shadow | 0 10px 30px -12px rgba(0,0,0,.18) | VERIFIED |
| Stack | Static HTML/CSS + one script, Cloudflare Pages, devicon | VERIFIED |

### 2.7 Faliqul Ishbah — faliq-portfolio.vercel.app/?v=3

**First impression.** Bold, photographic and editorial: after a loader with a percentage counter (VERIFIED in desktop-0), the name splits left and right around a cut-out portrait, over a perspective grid, with a two-row marquee of roles at the bottom. Strong on desktop.

**Typography.** Inter variable 100–900 only (VERIFIED). h2 48–60 px / 900 / -0.025 em, uppercase (VERIFIED). Body 16 px / 24 px, paragraph grey #525252 (VERIFIED). The visible giant name is **not** the `<h1>`: the h1 computes to 16 px / 400 (VERIFIED), so the visual hierarchy and the document outline disagree.

**Colour.** Monochrome: white #ffffff, near-black #0a0a0a, greys #f5f5f5–#404040 (VERIFIED tokens). Dark mode switches to #000 / #fff (VERIFIED). Colour comes only from project screenshots and logos.

**Layout.** Black pill nav with seven items (including gallery and an AI assistant). "What I do best" capability chips, "Selected works" as alternating text and screenshot rows with tag chips, a greyscale technology logo wall, experience and footer. Dense on mobile (VERIFIED screenshots).

**Components.** Pill chips, black "Visit site" and outline "Details" buttons, back-to-top button, language switch.

**Motion.** Nav items scale to 1.05 in 0.15 s; outline buttons invert to black and lift 3 px in 0.2 s (VERIFIED). Marquee and loader (VERIFIED screenshots). One `<canvas>` (VERIFIED). Reduced-motion rule present (VERIFIED).

**UX and accessibility.** The only site with a skip link (VERIFIED). Nav text duplicated for a roll-over effect ("HOME HOME" in the accessibility text, VERIFIED), which screen readers will read twice. The inactive language label is 40 % white (≈3.7:1, ESTIMATED background). About 904 KB, 73 images (VERIFIED). Mobile menu is a compact dark dropdown (VERIFIED screenshot).

**Strengths.** Memorable hero composition; clean project rows; good motion restraint after the intro.
**Weaknesses.** Loader delays content; h1 mismatch; marquee and AI assistant feel trend-driven; seven nav items.

| Token | Value | Status |
|---|---|---|
| Font | Inter variable 100–900 | VERIFIED |
| h2 | 60 px / 900 / -1.5 px, uppercase | VERIFIED |
| Light / dark | #ffffff / #000000 | VERIFIED |
| Body grey | #525252 (7.81:1) | VERIFIED |
| Pills | radius 9999 px | VERIFIED |
| Stack | Next.js App Router, Tailwind, Vercel Analytics + Speed Insights | VERIFIED |

---

## 3. Comparison matrix

| Site | Aesthetic | Theme | Display font | Body font | Accent | Layout pattern | Signature interaction | Mobile (1–5) | Accessibility concerns | Standout element |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 Daffa | Toy-brick neo-brutalism | Light only | Plus Jakarta Sans 800 + novelty face | Work Sans | Red #af101a, yellow #ffd700 | Card grid, hard shadows | "Scroll to build" image-sequence hero; springy button tilt | 3 | No aria on menu button; 41 MB+ payload; novelty font in UI | Committed metaphor |
| 2 Styfen | Swiss poster, monochrome | Light / dark | Space Grotesk 900 (faux) | Space Grotesk | None (black) | Editorial, full-bleed | Floating pills around giant name; status bar | 3 | Faint focus ring; hero overlap on mobile; overlay blocks hover | Bottom status bar |
| 3 Fajar | Design-tool, warm paper | Light / dark (system) | Plus Jakarta Sans 800 | Plus Jakarta Sans | Orange (light) / lime (dark) | Ruled grid, sticky project frames | Cursor-annotated intro; ⌘K search | 4 | Orange CTA 2.6–3.6:1 | Metaphor carried into every component |
| 4 Tanzz | Dark agency | Dark only | Space Grotesk 600–700 | Inter | None | Big type + rounded cards | Magnetic buttons; scroll-progress timeline | 3 | `outline: none`; 10 px UI text; 4.04:1 nav | Outline/solid headline mix |
| 5 Tito | Dark tech template | Dark only | Michroma | Michroma | Orange→red gradient | Centred hero, service grid | Loader, custom cursor, systems diagram | 2 | Empty `lang`; cursor hidden; wide font at body size | Systems diagram |
| 6 Farhan | Light friendly SaaS | Light / dark | Poppins 800 | Poppins | Blue #2f6bff | Two-column hero, numbered panels | ID-badge hero; pointer spotlight grid | 4 | Default focus only; heavy font loading | Credentials as a badge |
| 7 Faliq | Photo editorial, monochrome | Light / dark | Inter 900 | Inter | None | Split-name hero, alternating rows | Loader %, role marquee | 3 | h1 is 16 px; duplicated nav text; loader delay | Name split around portrait |

Mobile scores are ESTIMATED from the 390 px screenshots and menu tests.

---

## 4. Strongest element from each site, and fit for this student

Student story: Diploma CGPA 4.00, national-level outstanding graduate award, Cisco competition gold, an award-winning PHP/MySQL web project, an IT internship, community service, writing and sport. Computer engineering with a networking focus.

| Site | Strongest element | Fit | Why |
|---|---|---|---|
| 1 Daffa | One metaphor that frames the whole site (building with bricks) | **Adapt the idea, not the theme.** | A networking student has a natural metaphor of their own: packets, topology, layers, a path from source to destination. Using it gives the same coherence without borrowing toys. Keep it light; avoid a heavy image sequence. |
| 2 Styfen | The "at a glance" status bar (availability, location, date) | **Good fit.** | A small, factual strip can carry location (Malaysia), status (open to internships or roles) and one credential. It reads like a device status line, which suits networking. |
| 3 Fajar | Every component speaks the metaphor (layers, frames, selection handles) and a real two-theme token system | **Best fit.** | Swap design-tool language for network language: experience as "hops", the skill list as an interface table, sections numbered like OSI layers. The token discipline and fast static build (Astro or plain HTML) are directly reusable principles. |
| 4 Tanzz | One shared easing curve across all motion | **Good fit.** | Cheap to adopt and makes everything feel related. Drop the 10 px UI and missing focus states. |
| 5 Tito | Systems diagram explaining how parts connect | **Good fit if rebuilt honestly.** | A simple, static-first topology diagram of the award-winning PHP/MySQL project (client → web server → database) or of a Cisco lab would show networking understanding better than a decorative animation. |
| 6 Farhan | Credentials turned into a visual object (badge with CGPA and certificate count) | **Strong fit, but change the form.** | The student's numbers are the hook (4.00, national award, gold). Present them as a compact, verifiable proof strip with sources or dates, not a lanyard, which is already a recognisable template motif. |
| 7 Faliq | Clean alternating project rows with tag chips | **Good fit.** | Suits presenting few, strong projects with context, stack and outcome. Skip the loader and marquee. |

---

## 5. Patterns to avoid

1. **Loading screens and percentage counters** (sites 5, 7). They delay the content a recruiter came for and add nothing on a fast static site.
2. **Hidden or removed focus styles** (site 4: `outline: none`) and faint defaults (2, 5, 6, 7). Keyboard users lose their place. Design a visible focus ring as a first-class token, as site 3 does.
3. **Tiny UI text** (site 4: 10 px nav and buttons) and **low-contrast accent buttons** (site 3: white on light orange 2.59:1). Check every text/background pair against WCAG AA.
4. **Custom cursors and `cursor: none`** (site 5). Breaks precision and system accessibility settings.
5. **Display fonts at body size** (site 5: Michroma paragraphs) and **novelty fonts in navigation** (site 1). Hurts reading speed.
6. **Faux bold** (sites 2, 5: weight 900/700 requested but not loaded). Load the weights you use or do not use them.
7. **Heavy scroll-driven image sequences** (site 1: at least 41 MB). Costly on Malaysian mobile data plans and slow on mid-range phones.
8. **Very long mobile pages** (sites 1 and 5: 20,000–25,000 px). Prioritise; link out to detail pages.
9. **Template motifs now strongly associated with AI-generated or kit portfolios**: orange-to-red or purple gradients on buttons, glowing ring around a portrait, typewriter role lines, endless role marquees, "Hire me" plus floating AI chat bubble, lanyard ID cards, floating outline shapes, shadcn default neutrals untouched, stat tiles with "100% passion". Several of these appear in sites 5, 6 and 7.
10. **Gimmick stacking** (site 2: sound toggle, mascots, guestbook with reCAPTCHA). Each adds weight and distraction; pick at most one playful touch that relates to the story.
11. **Visual hierarchy that disagrees with the markup** (site 7: the giant name is not the h1; duplicated link text read twice). Keep one real h1 and clean accessible names.
12. **Unlabelled controls** (site 1 menu button without `aria-label`/`aria-expanded`; site 5 empty `lang`). Small fixes, often missed.

---

## 6. Shared principles for one original design

1. **One metaphor, from the student's own field, carried into components.** Networking offers layers, hops, packets, ports and status lights. Use it for section numbering, the timeline and micro-labels, but keep the content plain and readable. (From 1 and 3.)
2. **Proof before decoration.** Put the three strongest facts (CGPA 4.00, national outstanding graduate award, Cisco gold) in the first screen as a compact, factual strip, each with a date or issuer. (From 2 and 6.)
3. **Few projects, told well.** Alternating rows or a sticky frame with role, year, stack, the problem and the result; a simple architecture diagram for the PHP/MySQL project. (From 3, 5 and 7.)
4. **A real token system with two tuned themes.** Background, ink, muted, line, accent and focus colours per theme, with the accent allowed to shift between themes; honour `prefers-color-scheme` and remember the choice. (From 3 and 6.)
5. **Type: one sturdy variable family, at most one display face.** Body 16–18 px with 1.5–1.6 line-height; tight tracking only on large headings; load only the weights used. (From 3.)
6. **Motion: one easing curve, short durations, reduced-motion respected.** Reveals around 0.4–0.6 s, hovers 0.15–0.25 s, no loader, no scroll-jacking. (From 3 and 4.)
7. **Accessibility as a design feature.** Visible 2 px focus ring in the accent colour, AA contrast on every pair, a skip link, labelled menu button with `aria-expanded`, correct `lang`. (From 3 and 7.)
8. **Light and fast.** Static build, a target well under 1 MB on first load, images sized for mobile. (From 3 and 4.)
9. **Human texture from the whole person.** Community service, writing and sport belong in a short, warm section rather than in gimmicks; the personality should come from words and real photos. (Lesson from 2 and 6, inverted.)

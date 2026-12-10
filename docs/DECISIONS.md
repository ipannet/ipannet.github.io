# Decisions

| Date | Decision | Why | Status |
|---|---|---|---|
| 2026-12-10 | v1: plain HTML/CSS on GitHub Pages | Fast to ship and free | Done (live) |
| 2026-12-11 | Removed "745 participants" from the APJC line on the live site | The college checklist says there is no evidence for it; the Cisco results support "Round 1 Gold, one of seven Malaysian Gold winners" | Done (live) |
| 2026-12-11 | Private research kept in `../portfolio-private/`, outside the public repo | The Drive materials contain IC numbers, bank details (facilitator memo), family and minors' photos | Done |
| 2026-12-11 | **Proposed stack: Astro 7 (static output), plain CSS with custom-property tokens, a little vanilla TypeScript, deployed by a GitHub Actions workflow to GitHub Pages** | See below | **Approved 2026-12-11** |
| 2026-12-11 | Creative direction A, "The Route" (seed:1e4c7091424f4166, assigned candidate), with Codex's DNS-trace station | Chosen by Irfan from A, B and C | Approved |
| 2026-12-11 | Photo consent: parents at convocation, lecturers, Songkhla group shots (no close-ups of minors) may appear; primary-school sign photo may not | Irfan's answer | Approved |
| 2026-12-11 | MyCounsel: no screenshots, and no claim that KPTM's counselling unit uses it (described as designed for the unit) | Irfan's answer | Approved |
| 2026-12-11 | Religious-school background may appear, framed as a good start rather than a gap | Irfan's answer; exact wording to be shown to him before publishing | Approved |
| 2026-12-11 | Codex fact review: kept "I started at a religious school with little computing…" despite Codex finding #8 | Irfan approved this exact sentence; the KPTM records note was removed from that stop instead | Decided |
| 2026-12-11 | Booth photos: copyright notice and the poster's email line masked in the project copies | Codex finding #1, verified visually | Done |
| 2026-12-11 | **Direction changed from A "The Route" to an editorial, magazine-style design** (paper and ink with one vermilion accent, Archivo + Newsreader, offset 12-column grid). All verified content, the Evidence page and the DNS stepper stay; station codes and the route line go. Cover: his photo with a small Three.js network form. Case studies: MyCounsel, networking competitions, the DNS e-book, MODENAS | Irfan asked to apply the editorial concept to his portfolio and chose these options | Approved |
| 2026-12-11 | Degree title changed to "Bachelor of Computer Engineering Technology (Networking Systems) with Honours" | UniKL's 2026 programme list (A23) uses this title; his resume wording differed. Irfan approved | Done |

## Why Astro
- **Content separate from design:** Astro content collections hold stations, projects, awards and certificates as YAML/Markdown files with a schema. Adding a certificate means adding one file, and the build fails if a required field (issuer, date, source) is missing.
- **Images handled for us:** `astro:assets` with sharp makes responsive AVIF/WebP at build time, strips EXIF metadata (location data in phone photos), sets width and height, and lazy-loads below the fold.
- **Almost no JavaScript:** pages ship as static HTML. The few interactive pieces (route indicator, lightbox, theme toggle, view transitions) are small and use plain browser features.
- **Free hosting stays as it is:** GitHub Pages via Actions on the existing `ipannet.github.io` repo, so the address doesn't change.
- **Rejected:**
  - Next.js/React: more JavaScript and setup than a static portfolio needs.
  - Plain HTML (v1): no image pipeline and no content structure, so every update is a code edit.
  - Tailwind: a token system in plain CSS is clearer for a small hand-made design, and it avoids the "kit" look.
  - GSAP/Motion: CSS transitions, the View Transitions API and IntersectionObserver cover the planned motion.
- **Fonts:** self-hosted via Fontsource (Overpass, Atkinson Hyperlegible Next, Overpass Mono), using only the weights we need and `font-display: swap`.

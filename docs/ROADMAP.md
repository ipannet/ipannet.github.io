# Roadmap and acceptance criteria

| Milestone | Work | Done when |
|---|---|---|
| M0–M4 | Access, reference analysis, Drive research, direction, plan | Irfan approves the direction, structure and stack ← **we are here** |
| M5 Foundation | Astro project; tokens (colour, type, space, motion) for both themes; layout, nav, footer; content schemas; asset pipeline; v1 kept on a branch | `npm run build` passes; tokens are documented in DESIGN_SYSTEM.md; no private file is reachable from `public/` or git |
| M6 Core | All stations with verified copy and approved photos; case-study pages; certificates page; contact; CV link | Every claim matches SOURCE_VERIFICATION.md; every image is approved and has alt text; it reads well at 375 / 768 / 1440 |
| M7 Interactions | Sticky route indicator, station jumps, certificate lightbox (accessible dialog), view transitions, night theme, reduced-motion versions | Works by keyboard and touch; `prefers-reduced-motion` removes movement; no layout shift |
| M8 QA | Screenshots at 375, 390, 768, 1024, 1440 and 1920; impeccable detector; Lighthouse; axe accessibility; link check; Codex review | Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO on mobile (measured, not claimed); 0 axe violations; 0 broken links; no horizontal overflow |
| M9 Deploy | Actions workflow to GitHub Pages; sitemap, robots, Open Graph image, favicon, JSON-LD Person; handover README | The live site is checked at every width; Irfan approves before the push replaces v1 |

## Definition of done
This is the master brief's list (section 20). Any criterion that isn't met is reported in PROGRESS.md, not hidden.

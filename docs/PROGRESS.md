# Progress

## Status
v1, a single-page static site, has been live at https://ipannet.github.io since 2026-12-11. v2, a full redesign following the master prompt, is in research and planning. Implementation waits for Irfan's approval.

## M0: Environment and access (2026-12-11)
| Item | Result |
|---|---|
| Project folder | `irfan-portfolio/` is a git repo (branch `main`), pushed to `ipannet/ipannet.github.io`. v1 is plain HTML, CSS and JS. Private research is kept outside the repo in `../portfolio-private/`. |
| Google Drive | Verified through the Drive connector. The folder can be read but not edited: the files are owned by KPTM staff and a student account. The folder is shared as **"anyone with the link"**, so files and thumbnails download without signing in. This is also a privacy point for Irfan (see below). |
| Image analysis | The connector's `read_file_content` returns OCR text and labels for images, not descriptions. Visual inspection uses Drive thumbnails downloaded locally and arranged into contact sheets. |
| Browser | The built-in browser pane works. Playwright MCP is available for agents. |
| GitHub | `gh` is signed in as `ipannet` with repo scope. Pages deploys from `main` /. |
| Local tools | Node 26.13.1, npm 11.20.0, Python 3.12 with Pillow and PyMuPDF. |
| Codex | CLI 0.173.0, signed in. Used for blind drafts and review. |
| Gemini (agy) | 20% of the weekly quota left (resets 2026-12-14). Following the hub rules, it is kept for video review only. |
| Limits | Folder contents are only as complete as the Drive listing. Videos are not watched unless Gemini is used. Drive files owned by others can't be edited (and shouldn't be). |

### Privacy note for Irfan
Anyone who has the Drive folder link can open every file in it, including family and school photos, write-ups and certificates. Consider asking the folder owner to restrict access once the portfolio assets have been copied.

## M1–M4 (2026-12-11): done, awaiting approval
- **M1:** all 7 reference sites analysed (`REFERENCE_ANALYSIS.md`).
- **M2:** 41 documents read, with sources S1–S40; 550 Drive files inventoried; 66 originals downloaded into the private folder.
- **M3:** directions A, B and C written (Codex blind draft used for C and for the DNS-trace idea); design system drafted.
- **M4:** stack, structure and roadmap written.
- **Proposal:** `../portfolio-private/PROPOSAL.md`.
- **Live-site fix:** the APJC claim was corrected (commit 64595dd).

## M5 foundation (2026-12-11), branch `v2-astro` (not committed or pushed)
- **Built:** Astro 7.5 static site; design tokens (day and night); self-hosted Overpass, Atkinson Hyperlegible Next and Overpass Mono; base layout with skip link and theme toggle (saved in localStorage).
- **Content:** collections (profile, stations, certificates), where every claim needs `sources` and `basis`.
- **Components:** SignFrame (AVIF/WebP, captions), Station (interchange with award branches), Hero with key facts on the line.
- **Pages:** sample MyCounsel station, an Evidence placeholder page, a 404 page.
- **Photos:** 11 approved photos in `src/assets/photos`, metadata stripped and checked. The hero is a still from Z7 at 2 s.
- **Checked:**
  - `astro check` reports 0 errors.
  - Rendered at 1440 and 375, in day and night themes.
  - No horizontal overflow; all fonts load.
  - The privacy grep of `dist` is clean.
- **Local preview:** use `astro preview`. Python's http.server fails here on Windows paths longer than 260 characters.

## M6 content (2026-12-11), branch `v2-astro` (not committed)
- **Stations:** all 9 written from SOURCE_VERIFICATION and Irfan's answers: Yan, KPTM, MyCounsel, Networks and security, the e-book, community, MODENAS, convocation, UniKL (shown as in progress).
- **Sources:** each entry lists its source ids; `irfan` means his written answers of 2026-12-11.
- **Route indicator:** a sticky list of stops that marks the one in view (`aria-current`) and scrolls itself on phones.
- **Trace a lookup:** a 6-step DNS walkthrough using documentation-only names and addresses (example.com, 192.0.2.x). Without JavaScript it shows as a plain list, and each step is read out through `aria-live`.
- **Evidence page:** 19 issuer documents in 6 groups, plus 5 items recorded only by KPTM. No scans are posted.
- **New images:** the Yan gown photo (AL66), the Songkhla welcome banner (AW4), and the e-book cover rendered from S39. Metadata is stripped from all three.
- **Checked:**
  - `astro check` reports 0 errors.
  - Rendered at 375, 768 and 1440; no horizontal overflow.
  - Stepper behaviour tested (6 steps, Back disabled at the start, restart works).
  - The privacy grep of `dist` is clean.

## Local evidence (2026-12-11)
Read Irfan's folder `C:\DIPLOMA COMPUTER SCIENCE` (read only). The new sources are L1–L7 in SOURCE_VERIFICATION Part C.
- **Now verified:** CGPA 4.00 and Dean's List (transcript); WSMB national final 9–11 Jun 2026 at CIAST (participation); the WSMB pre-qualifier; convocation on 21 Dec 2025; SUAP volunteer and badminton participation.
- **Site updated to match**, and the Evidence page now has an Academic record group.

## Next
- Fact review of the built text by Codex before publishing.
- Then M7/M8: polish, Lighthouse and axe checks, GitHub Actions deploy (needs Irfan's OK to push).

## Editorial redesign (2026-12-11)
- Direction changed from "The Route" to an editorial, magazine-style design at Irfan's request (see DECISIONS.md).
- Cover: oversized name, his KPTM portrait (leans slightly with the pointer), a small live Three.js network form, cover lines to the work, three key facts.
- Selected work: MyCounsel, Networks and security, the server e-book (with the DNS stepper), MODENAS, as large case studies on an offset 12-column grid.
- About: pull quote (his approved sentence) and five chapters: Yan, KPTM, community, convocation, UniKL.
- Content moved from `src/content/stations` to `src/content/chapters` (new fields: group, type, tech, tagline). All facts unchanged except: the Yan sentence moved into the About pull quote; MODENAS tagline added.
- Fixed: DNS stepper showed every step at once (CSS overrode `hidden`).
- Checked: `astro check` 0 errors; build OK; rendered at 1440, 768 (dark) and 375; no overflow; no console errors; privacy scan clean (one false positive inside Three.js shader code).
- Codex copy review (high): 6 findings, all verified; 5 fixed. Degree title: changed to UniKL's official wording with Irfan's approval. Resume says "Bachelor of Computer Engineering (Networking System)"; UniKL's 2026 programme list (A23, p. 2) says "Bachelor of Computer Engineering Technology (Networking Systems) with Honours". Irfan to confirm from his enrolment letter.
- Not yet checked: reduced motion in a real browser setting; keyboard-only pass; Lighthouse/axe.
- Next: Irfan reviews the new taglines and layout, then M7/M8 (polish, audit, deploy with approval).

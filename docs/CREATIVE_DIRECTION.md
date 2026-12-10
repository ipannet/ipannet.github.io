# Creative direction (proposal, awaiting Irfan's choice)

Written 2026-12-11. Grounded in `REFERENCE_ANALYSIS.md`, `PRODUCT.md` and the private verified profile and photo map.
Surface mode: **Experience**. A portfolio's first screen has to show the person and his work, not a generic template.

## How these were found
- **What is unique about him:** he started at a religious secondary school in Yan, Kedah, with little computing background. Step by step he became the top diploma graduate across all KPTM campuses (Anugerah Platinum 2025). Along the way he won a Cisco Gold, took MyCounsel to 4 innovation medals, co-wrote a server-configuration e-book and reached the WorldSkills Malaysia national final. He is now on the networking track at UniKL.
- **The rut (excluded):** the dark "developer" template (neon, fake terminal, typewriter roles) and its opposite, the light SaaS template (gradient buttons, ID-card hero, card grids). Five of the seven references sit in one of these.
- **Seven candidates from his own world, ranked by fit:**
  1. A Malaysian newspaper education feature ("pelajar cemerlang" spread). His convocation photos include a reporter interviewing him.
  2. A convocation programme booklet with an honours list.
  3. **A rail-line route diagram that is also a network trace.** His journey runs from Yan to Alor Setar to Kuala Lumpur, hop by hop.
  4. A lab manual or how-to guide, like his own e-book (numbered steps, topology, address tables).
  5. An innovation-exhibition poster board (the iCompEx booth).
  6. A certificate file with plastic sleeves.
  7. A patch panel with a cable-labelling scheme (a tool-world candidate, so only one allowed).

  The direction-picking tool (impeccable's concept seed) chose candidate 3 to build. My own top pick, candidate 1, is offered as an alternative.

---

## Direction A: "The Route" (recommended)

**Thesis:** Irfan's story laid out as one line, the way a rail map shows a journey and a network trace shows packet hops. Every milestone is a station on the line, and every station has its evidence.

- **Why it fits him:** it is literally his field. In networking, a route is a sequence of hops, and he studies routing. It is also literally his life: three real places (Yan, Alor Setar, Kuala Lumpur) joined by a line. It turns "how he has grown" into the structure of the site, so nobody has to say "journey". The line keeps going past UniKL, which says "still travelling" without any claim about the future.
- **Visual mood:** daylight platform signage. Calm, very legible, and precise about information. The confidence comes from bold scale, a strong line and real photographs, not from decoration.
- **Palette (proposed; contrast checked when the tokens are built):**
  - `#F3F4F0` platform white (page ground)
  - `#E4E6E0` concrete (surfaces, rules)
  - `#15191F` signage ink (text)
  - `#5A616B` muted ink (secondary text)
  - `#0E6B4A` **padi green**, the line colour. It comes from Kedah's rice fields, and it is the only strong colour on the page. It is used for the line and the primary action only.
  - `#A87000` interchange gold, used only as an award marker (3.8:1 against the page, above the 3:1 needed for non-text markers), never for text.
  - The night theme is designed as a night service, not an inverted day: `#0F1317` ground, `#E9ECE6` text and a lighter green `#3FBF8A` line.
- **Type:**
  - **Overpass**, a free face derived from highway signage, for the display, the station names and the labels. Large sizes are set tight, with uppercase station codes.
  - **Atkinson Hyperlegible Next** for the body text. It was designed for legibility, which suits an accessibility-first build.
  - **Overpass Mono** for dates and codes (e.g. `KD·01 YAN`, `2025·08`).
  - Hierarchy comes from size, weight and case only, with no decorative boxes.
- **First viewport:**
  - His name sits very large on the left, with one plain line beneath it: networking and systems student, UniKL.
  - A professional photo of him in front of the KPTM mural, taken from the opening scene of the Platinum video, fills the right side.
  - Across the bottom, the green line starts at `YAN` and runs off the screen edge, with the first three stations visible.
  - A factual strip sits on the line: Anugerah Platinum 2025, CGPA 4.00, Cisco APJC Gold 2025, each with its issuer.
  - Two actions: Email and LinkedIn, plus CV when it's ready.
- **Visitor path:** each scroll moves one station along the line.
  1. Yan (roots, school).
  2. KPTM Alor Setar (diploma, peer tutor, GSS).
  3. MyCounsel (the project, as an interchange with 4 medal branches).
  4. Competitions: Cisco, NJCO, WorldSkills.
  5. The e-book.
  6. Community: Songkhla and the facilitator role.
  7. Convocation and Anugerah Platinum, the big interchange with photos from the stage and the interview.
  8. MODENAS internship.
  9. UniKL, shown as an open ring: in progress.
- **Photographs:** each station has its own real photo in a consistent signage frame: one fixed aspect ratio per type, and a caption bar that reads like a platform sign (place · date · source). Certificates open in an accessible lightbox from the station's "Evidence" link.
- **Signature interaction:** on desktop, a sticky line map runs along the left edge (on a phone, a slim strip at the top). It shows where you are on the route, and each station can be clicked to jump there. Moving between stations uses short view transitions, about 0.3 s. There is no loader and no scroll-jacking.
- **Detail pages:** MyCounsel and the e-book each get a short case-study page (problem, his part, stack, outcome, evidence). The rest stays on the main line.
- **Mobile:** the line runs vertically down the left edge, and stations stack as photo, sign, text. Nothing is just the desktop layout shrunk down.
- **Honest risk:** a transit-map site is a known idea in design circles. Done literally (an MRT logo look, roundels), it becomes a costume. The defence is to use only the grammar: a line, stations, codes and signage type, with no copied transit branding, and to keep the content plain.

**Raised by the challengers it beat** (alternative worlds the concept-seed tool offered; I declined each but kept one discipline from it):
- *From the phosphor terminal:* one type system. Hierarchy comes from size, weight, case and rules alone; no badges and no boxed cards.
- *From the darkroom exposure record:* tonal discipline. Neutrals snap to a fixed 9-step ramp, and every photo gets the same treatment rules.
- *From the creator-hardware bench:* one reserved colour. Padi green means "the line and the main action" and nothing else.
- *From the treasure map:* provenance. Every station's claims show their evidence (issuer, date, certificate preview), and claims that rest on staff write-ups say so.
- *From the rain-night cityscape:* a designed night theme ("night service"), not a colour inversion.
- *From the colour-chord canopy:* states labelled by more than colour. A filled station means completed, a ring means in progress and a diamond means award, each with a text label.

## Direction B: "The Feature" (my top-ranked pick; more familiar)

**Thesis:** the site reads like a newspaper's education feature about him: big photography, an editorial headline, columns, captions and pull-quotes. The award photos become a front page.

- **Mood:** broadsheet. Off-white newsprint `#F5F1E8`, ink `#141414`, one deep red accent `#A3242A` for kickers.
- **Type:** Newsreader (serif display and body) and Inter Tight for captions and labels.
- **First viewport:** a front-page layout, with the convocation stage photo (C52) as the lead image and a headline under it.
- **Strengths:** photography carries everything, and it matches the press coverage he actually received.
- **Honest risk:** editorial portfolios are common (reference site 7 leans this way). Pull-quotes would need quoting staff write-ups, which needs their permission. It says less about networking.

## Standard option (always available)
A clean, conventional one-page professional portfolio at full craft: hero, about, experience, projects, awards, contact, in the polish of the best reference (Fajar). It is safe, and it is not distinctive.

---

## What every direction must do
- Make the three strongest facts visible in the first screen, with dates and issuers.
- Use his real photographs in context, with honest captions and credits (e.g. "Photo: KPTM live stream").
- Meet WCAG 2.2 AA, have no loader, weigh well under 1 MB on first load, and respect reduced motion.

## Codex blind draft (written before Codex saw these directions)
Codex proposed two directions of its own:
- **"The Teaching Copy"**, its recommendation: the site as an illustrated field guide with a tutor's margin notes. It is built on his e-book lab (client, two servers, router) and his peer tutoring. Paper `#F7F1E3`, ink `#202D2A`, binding green `#16564D`, rust `#853D2B`; Newsreader and Source Sans 3. Its signature interaction is a worked DNS-lookup example shown as a tutor's note.
- **"At the Booth"**: it opens on the iCompEx booth photo, styled as an exhibition. Plum and marigold, Barlow Condensed.

Where Codex and I agree, from separate starting points:
- Both of us drew from his own world rather than a template.
- Both of us lead with networking.
- Both of us attribute CGPA 4.00 and Platinum to KPTM's records.
- Both of us rule out loaders, terminals and card grids.

Codex's warning on "At the Booth" (it makes the web project his headline when his field is networking) also applies to my Feature option.

**Taken into Direction A from Codex:**
- **A worked-example station.** At the e-book station, "Trace a lookup" follows one DNS request hop by hop (client → DNS server → web server), using the same line-and-station grammar. It is labelled as an illustration from his e-book. This lets a recruiter *see* him explain a networking idea in under a minute, and it fits the route metaphor exactly.
- **Within the first phone screen:** his current level, networking focus, Email, LinkedIn and CV.

"The Teaching Copy" is offered to Irfan as a full alternative (Direction C).

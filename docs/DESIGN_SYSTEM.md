# Design system: draft for Direction A, "The Route"

> **Superseded on 2026-12-11.** The site now uses the editorial direction: paper #efede8 and ink #111110 with one vermilion accent (#c42e0c light, #ff5a2e dark), Archivo (variable width) for display and body, Newsreader italic for decks and quotes, a 12-column offset grid. Tokens live in `src/styles/tokens.css`; the sections below describe "The Route" and are kept for history.


Draft. It becomes binding once Irfan approves the direction and is finalised in M5. Contrast ratios below were computed (WCAG formula).

## Colour tokens
| Token | Day | Night | Use | Contrast |
|---|---|---|---|---|
| `--ground` | `#F3F4F0` | `#0F1317` | Page | — |
| `--surface` | `#E4E6E0` | `#1A2026` | Rules, panels | — |
| `--ink` | `#15191F` | `#E9ECE6` | Text | 15.96 / 15.64 |
| `--ink-muted` | `#5A616B` | `#A7AEB5`* | Secondary text, captions | 5.66 on ground, 4.97 on surface |
| `--line` | `#0E6B4A` | `#3FBF8A` | The route, primary action, links | 5.90 on day ground; 8.02 on night |
| `--on-line` | `#FFFFFF` | `#0F1317` | Text on line-coloured buttons | 6.52 / 8.02 |
| `--award` | `#A87000` | `#D9A441`* | Award (interchange) marker only, never text | 3.82 (non-text ≥ 3:1) |
| `--focus` | `--line`, 2 px plus a 2 px ground offset | same | Keyboard focus | — |
(*) Night values are checked when the tokens are built.

Neutrals snap to one 9-step ramp, and no other greys are allowed. Padi green is the only strong colour.

## Type
| Role | Face | Size (mobile → desktop) | Weight / tracking |
|---|---|---|---|
| Display (name) | Overpass Variable | clamp(3rem, 9vw, 7.5rem) | 800, -0.02em |
| Station name | Overpass | clamp(1.75rem, 4vw, 3rem) | 700, -0.01em |
| Code / date | Overpass Mono | 0.8125–0.875rem | 500, +0.04em, uppercase |
| Body | Atkinson Hyperlegible Next | 1.0625–1.125rem / 1.6 | 400; 700 for emphasis |
| Caption (sign bar) | Overpass | 0.875rem / 1.4 | 600 |

Hierarchy comes only from size, weight, case and rules, with no decorative boxes. Body measure is at most 68ch.

## Layout
- **Container:** 76rem.
- **Grid:** 12 columns, with the route rail in a fixed 4rem gutter on the left (desktop). On mobile it becomes a 1.5rem rail.
- **Breakpoints:** 480 / 768 / 1024 / 1440.
- **Spacing:** a 4 px base scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 144). Station spacing varies with content weight, so interchanges get more room.

## Components
- **Station:** a marker on the rail, then code and date, then the station name, then the photo in a sign frame, then text, then an "Evidence" link.
- **Station markers:** completed is a filled circle; in progress is a ring; an award is a gold diamond. Each also has a visible text label.
- **Sign frame:** the photo at a fixed ratio (4:5 portrait, 3:2 landscape) with a caption bar below: place · date · credit.
- **Interchange:** a wider station with 2 to 4 branches (for example MyCounsel's 4 awards), each with its result and evidence.
- **Route rail:** sticky. It shows the current station through `aria-current`, and each station is a link.
- **Lightbox:** a native `<dialog>` with focus trapped and restored, closed with Esc.
- **Buttons:** a line-filled primary button and an outlined secondary one. Radius is 2 px (sign-plate square), with no shadows.
- **Trace a lookup:** a stepper of 3 to 4 hops with Next and Back controls and an `aria-live` description.

## Motion
| What | Duration | Easing |
|---|---|---|
| Hover / press | 150 ms | `cubic-bezier(.2,.7,.2,1)` |
| Station reveal (opacity plus 12 px rise, once) | 400 ms | same |
| Route marker advancing | 250 ms | same |
| View transition between pages | 300 ms | same |

There is no loader, no scroll-jacking and no parallax. With `prefers-reduced-motion`, reveals and transitions are removed, and the rail updates instantly.

## Imagery
- Use real photos only, each with a caption that gives event, date and credit.
- Crop around the face or the main action.
- Apply no filters or duotone, so photos keep their own colour on the neutral ground.
- Files are AVIF/WebP via the build at 480 / 800 / 1200 / 1800 widths, with EXIF stripped.
- The hero image is preloaded with `fetchpriority=high`; all other images are lazy-loaded.

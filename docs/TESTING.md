# Testing

## v1 (2026-12-10 / 11)
- **Built-in browser at desktop and 375 px:** layout correct, no horizontal overflow, mobile menu opens and closes (Esc returns focus), no console errors.
- **Codex review:** 10 findings. 8 fixed. 1 needed no change (availability already confirmed). 1 is pending: the CV file (its button is hidden until the file exists).
- **Live check:** after each push, every asset on ipannet.github.io returned HTTP 200, and the APJC correction is confirmed live.

## v2 plan (M8)
- **Screenshots** at 375, 390, 768, 1024, 1440 and 1920, in both themes.
- **Keyboard pass:** skip link, rail, lightbox, trace stepper, theme toggle.
- **Automated checks:** axe-core, Lighthouse (mobile), a link checker, `astro check`, and the impeccable detector.
- **Content audit:** every claim is checked against `SOURCE_VERIFICATION.md`, and every image against the approved list.
- **Privacy scan:** grep the built output for IC or phone patterns and for private file names.

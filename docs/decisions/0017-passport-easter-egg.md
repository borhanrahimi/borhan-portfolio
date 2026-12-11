# ADR 0017: Passport stamps Easter egg

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0013](0013-about-recruiter-first.md) (recruiter-first About) · [ADR 0004](0004-interactive-journey-map.md) (the earlier airplane Easter egg idea)

## Context

The site is built for recruiters first, but Borhan wants it to also show that he is playful and
creative: a small reward for the people who explore. It must not get in the way, add height to
About (which fits exactly one screen), or confuse anyone who never finds it.

## Decision

- **Every country opened in About earns a stamp.** Iran, the default, starts stamped. Each
  visited tab shows a small dot in its country color next to its name.
- **A quiet counter** under the portrait ("Passport 3/5") replaces "Chapter NN" and hints that
  there is something to collect. It is announced politely to screen readers.
- **Opening all five** opens a passport about a second later, after the last country has had a
  moment on screen. It shows:
  - "Passport · گذرنامه", the name in English and in Persian (برهان رحیمی);
  - five stamps drawn as SVG, one shape and tilt per country, in each country's colors, with
    its code and years; they land one after another with a spring;
  - "Journey complete · 5 / 5", a short message, a "Let's build something together" email
    button, and Close.
- **It only opens by itself once.** After that the counter becomes an "Open passport" button.
- **Built on `<dialog>`** (`showModal`), so focus, Escape, and the backdrop come from the
  browser. Clicking the backdrop or × closes it. With reduced motion the stamps appear without
  animation.
- **Text** lives in `passport` in `src/content/about.ts`; the stamps reuse `countries.ts`.

## Consequences

- No extra height: About still measures one screen at 1366 × 768 and 1440 × 900.
- Progress is kept only for the visit (React state); a reload starts again from Iran.
- Code: `src/components/about/culture/Passport.tsx`, plus `visited` in `About.tsx` and
  `CountrySelector.tsx`.

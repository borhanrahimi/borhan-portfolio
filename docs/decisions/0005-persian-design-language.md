# ADR 0005: A Persian design language instead of a neutral one

- **Status:** Superseded by [ADR 0006](0006-editorial-design-system.md)
- **Date:** 2026-12-09

## Context

The first pass used a neutral black, white, and grey look that could have
belonged to anyone. The site should feel personal and say something about
where I come from before a visitor reads a word.

## Decision

Build the visual identity on Persian art and architecture:

| Element | Choice | Source of the idea |
| --- | --- | --- |
| Primary color | Turquoise `#1a9a9a` (text-safe: `#0b6e6e`) | *Firouzeh* tilework in Isfahan's mosques |
| Accent | Saffron `#e0801f` (text-safe: `#a9560a`) | Persian saffron |
| Supporting | Pistachio `#8db360`, pomegranate `#b4322a` | Iranian produce and textiles |
| Background | Parchment `#fbf5ea` | Old manuscripts and miniature paintings |
| Pattern | Eight-pointed star (*khatam*) tile, at low opacity | Persian geometric tiling |
| Photo frame | Pointed arch | The *iwan* arches of Persian architecture |
| Display type | Fraunces (serif, with italics) | Warm, calligraphy-like contrast |
| Body type | DM Sans | Clean and readable |
| Persian type | Vazirmatn | A modern open-source Persian typeface |
| Persian words | "سلام" (salām, hello) and the map title | My native language |

All colors are design tokens in `src/app/styles/themes.css`, exposed to
Tailwind through `@theme` (ADR 0002). Every text color meets WCAG AA (4.5:1)
on the background:

| Text color | Contrast on parchment |
| --- | --- |
| Ink `#1d2b2f` | 13.5 : 1 |
| Muted `#56656a` | 5.6 : 1 |
| Turquoise deep `#0b6e6e` | 5.6 : 1 |
| Saffron deep `#a9560a` | 4.8 : 1 |

The brighter turquoise and saffron are used only for decoration (lines, pins, shapes).

## Consequences

- ✅ A recognizable, personal identity instead of a template look
- ✅ Contrast was checked when the palette was chosen
- ⚠️ Three web fonts; `next/font` serves them from the site itself with no layout shift,
  but they add to the page weight
- ⚠️ The old dark ("neon") theme was removed; a dark theme needs its own palette later

# ADR 0011: Swiss minimal design and a one-screen cultural About

**Status:** Accepted · 2026-12-09
**Replaces:** the About design of [ADR 0009](0009-warm-monochrome-about-story.md) (its warm palette and five-part story)
**Keeps:** one screen per section, from [ADR 0010](0010-one-screen-sections.md)

## Context

Borhan wrote a new brief: a premium, Swiss-inspired, minimal site that brings
his engineering work together with his international upbringing. About Me
should be one full-screen section, with an interactive way to explore the
countries that shaped him. This phase covers only About, the theme, and the
navigation; Experience and Projects keep their content and design.

## Decision

- **Palette.** White by default, near-black in dark mode, neutral greys
  (`src/app/styles/themes.css`). Text colors meet WCAG AA (4.5:1) in both themes.
- **Type.** Geist for the About hero, at large sizes with tight tracking.
  Instrument Serif stays in Experience, Projects, and Contact until they are
  redesigned.
- **About is one screen** (`src/components/about/About.tsx`): the story on the
  left, an illustration on the right, and a country selector along the bottom.
- **Countries are configuration** (`src/content/countries.ts`). Each has a name,
  a short personal description, and a color: Desert Gold (Kuwait), Persian Blue
  (Iran, selected first), Emerald Green (UAE), Chinese Red (China), American Navy
  (United States). These are creative choices, not official national colors.
- **Colors that work in both themes.** Each country has three shades: the brand
  color for illustrations on white, a text-safe shade for white, and a lighter
  shade for the dark theme (the brand gold is 2.4:1 on white, and the navy 1.4:1
  on black). `.country-scope` in `globals.css` picks the right one, and Tailwind
  exposes it as `text-country` and `bg-country-art`.
- **Custom SVG illustrations** (`src/components/about/culture/Artwork.tsx`), one
  per country, drawn from geometry rather than flags or photos: dunes and the
  Kuwait Towers' spheres, a Persian arch with an eight-point star tile field, the
  Dubai skyline, a pagoda in a moon gate, and a modern facade with San Antonio's
  tower. They use only theme colors, so one drawing serves both themes.
- **The selector is a WAI-ARIA tab list** (arrow keys, Home, End), and the
  illustration is its tab panel. The artwork sits in a box with a fixed shape, so
  changing country never moves the layout.
- **Motion:** staggered CSS entrances, a clip-path reveal and layered rise for each
  illustration, a sliding marker in the selector and the navigation. All of it is
  reduced or off with `prefers-reduced-motion`. No new dependencies.
- **Navigation:** a wordmark, the four sections with a sliding underline for the
  one in view, the theme toggle, and the résumé. The live clock and the airplane
  marker were removed to keep it minimal.

## Consequences

- ✅ About introduces Borhan in one screen, and the cultural story is interactive
  without being playful.
- ✅ Adding or editing a country is a change to one file.
- ⚠️ The previous About components (`Intro`, `Journey`, `Today`, `Beyond`,
  `NextChapter`, `PhotoGallery`, `worldMap`) are no longer on the page. They are
  kept for review and can be deleted once this direction is approved.
- ⚠️ The serif headings in Experience, Projects, and Contact now sit on the new
  white theme; they get their own redesign in a later phase.

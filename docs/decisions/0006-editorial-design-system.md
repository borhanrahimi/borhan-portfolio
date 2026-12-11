# ADR 0006: An editorial design system: white, sharp, and precise

- **Status:** Partly superseded by [ADR 0009](0009-warm-monochrome-about-story.md) (palette, fonts, boarding pass)
- **Date:** 2026-12-09
- **Supersedes:** [ADR 0005](0005-persian-design-language.md)

## Context

ADR 0005 leaned on Persian decoration: Persian words, a tile pattern, a
parchment background, and rounded shapes. Reviewing it on screen, it read as
themed rather than professional, and the rounded shapes looked like a generic
app UI. The goal is still a site that feels personal, but through confident
layout and color rather than ornament.

## Decision

An **editorial, "spec sheet" style**: the look of a well-designed technical
document or travel itinerary.

**Shape and layout**
- White background, black hairline rules, and **no rounded corners** anywhere.
- Sections are numbered (`01 / About`, `02 / …`), and figures are labelled (`Fig. 1`).
- Key facts are a two-column spec table instead of badges or cards.
- Map pins are squares, and the places I've lived are a numbered itinerary.

**Color**: heritage colors on white, used with restraint:

| Token | Value | Use | Contrast on white |
| --- | --- | --- | --- |
| Ink | `#0b0b0c` | Text, rules, borders | 19.7 : 1 |
| Grey | `#5f6368` | Secondary text | 6.1 : 1 |
| Persian blue | `#1c39bb` | Primary accent, home pins, highlighted words | 8.9 : 1 |
| Persian red | `#b8322a` | Section numbers, the Easter egg airplane | 6.0 : 1 |
| Forest green | `#1f5132` | Places I've visited | 9.2 : 1 |
| Orange | `#e8590c` | Route line and underlines only (not text) | 3.6 : 1 |

**Type**
- **Inter Tight** for headings and body: tight, modern, and readable.
- **JetBrains Mono** for labels, numbers, and coordinates: a nod to engineering.

**Personal touches without decoration**
- A black-and-white portrait that turns to color on hover, with a Persian blue offset block.
- Real coordinates on each place card, and the total distance in the airplane Easter egg.

## Revision: one color, one accent, and a dark centerpiece

Showing Persian blue, Persian red, orange, and forest green on one screen made
the page feel busy, with nothing standing out. The rules now are:

- **Persian blue** is the main color (section numbers, highlighted words, the
  main button). **Orange** is the only accent (route, planes, status). Persian red
  and forest green stay in the tokens for later sections but are not used in About.
- The boarding pass is **dark** (`--night`) on the white page, so it is the one
  bold object on screen. Colors for dark backgrounds (`--sky`, `--night-muted`)
  meet WCAG AA on `--night`.
- The portrait is shown in **full color** with no decoration.
- **Split-flap headline:** the name flips through letters like a departures board,
  then settles. The server renders the final text, screen readers get it once,
  and the effect is skipped when reduced motion is preferred.
- Modern touches are welcome, as long as they serve the travel theme and stay calm.

## Consequences

- ✅ Reads as professional at first glance, and personal on a closer look
- ✅ Two fonts instead of three; every text color meets WCAG AA
- ✅ The style (rules, numbering, mono labels) carries over easily to Experience and Projects
- ⚠️ A minimal style depends on precise spacing and alignment, so it needs care in every section

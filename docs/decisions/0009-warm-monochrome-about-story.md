# ADR 0009: Warm monochrome, light and dark themes, and About as a five-part story

- **Status:** Accepted
- **Date:** 2026-12-09
- **Supersedes:** the palette, fonts, and boarding-pass map of [ADR 0006](0006-editorial-design-system.md). Its layout rules (numbered sections, hairlines, mono labels, no rounded corners) still apply.

## Context

The About section had grown into one dense screen: a greeting, a fact table, and
a dark boarding-pass map. It showed the facts but didn't tell the story. The new
brief asks for a premium, editorial About page that explains an international
background (Kuwait, Iran, Dubai, China, San Antonio), with light and dark modes.

Two content rules shape the design:

1. **Only confirmed facts.** No invented cities, dates, or travel order.
2. **Undated moves are not drawn as routes.** The early-childhood moves between
   Kuwait, Iran, Dubai, and China have no known order, so they appear as places only.

## Decision

**Palette:** warm monochrome, about 80% neutral and 20% accent, with one job per accent:

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#F5F3EE` warm ivory | `#141615` charcoal | Page |
| `--ink` | `#141615` | `#F1EEE7` | Text, rules |
| `--muted` | `#6B675F` | `#A39E95` | Secondary text (AA on both) |
| `--accent` / `--accent-ink` | `#C76B39` / `#A4522A` | `#D98457` | Section numbers, selected items |
| `--forest` | `#254E3D` | `#8CBBA0` | Identity type ("Rooted in Iran.") |
| `--ocean` | `#356D8C` | `#80B1CC` | Geography: map, coordinates, periods |

Burnt orange (`#C76B39`) is 3.4:1 on ivory, so small text uses the darker `--accent-ink`.
Every text color meets WCAG AA in both themes.

**Type:** Instrument Serif for display headings, Geist for text, Geist Mono for
labels, dates, and coordinates. All three load through `next/font`.

**Themes:** tokens switch on `<html data-theme>`. An inline script sets it before
the first paint (saved choice, else the OS setting), so there is no flash. The
toggle cross-fades with the View Transitions API where available. Without
JavaScript, the CSS follows `prefers-color-scheme`.

**About, in five parts** (`1.1`–`1.5`): Introduction, The journey, Who I am today,
Beyond engineering, The next chapter.

**Journey map:** a sticky map beside a scrolling timeline (stacked on phones).
- Projected at build time with d3-geo, as before (ADR 0004). The Persian Gulf area adds
  50m coastlines clipped to a small box, so zooming in stays crisp without
  shipping the detailed world.
- Each chapter sets a zoom level (world, Asia, Persian Gulf). The map animates its `viewBox`;
  a `--k` CSS variable keeps strokes, markers, and labels the same size on screen.
- **Filled squares** are cities with known coordinates (Dubai, San Antonio).
  **Hollow squares** are countries without a named city (Kuwait, Iran, China),
  placed at the country's center.
- Only three moves have dates: Dubai → Iran (2008), Iran → Dubai (2018),
  Dubai → San Antonio (2020). Each draws itself when the timeline reaches it.
- The timeline follows scrolling with an `IntersectionObserver` and never moves the page itself.
- The airplane Easter egg stays, now flying only the dated moves.

**Motion:** CSS for the hero (lines rise from a mask, the portrait is uncovered), so the
headline doesn't wait for JavaScript. Framer Motion for scroll reveals and the map.
Reduced motion turns all of it off. The split-flap headline was removed because it
reads like a typing effect.

## Alternatives considered

| Option | Why not chosen |
| --- | --- |
| Keep the boarding pass | Strong theme, but a dark card on a light page fights the new palette, and it suggested a single flight Kuwait → Texas |
| Inset map for the Persian Gulf | Two maps to read; zooming one map tells the story in sequence |
| Draw childhood moves as routes | Would invent an order that isn't known |

## Consequences

- ✅ The story reads in order, and the map shows only what's true
- ✅ Light and dark themes from one set of tokens
- ⚠️ The page is longer; the navigation still jumps straight to Experience, Projects, and Contact
- ⚠️ The HTML carries the map paths (~110 KB gzipped for the whole page); acceptable for now

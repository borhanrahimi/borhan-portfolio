# ADR 0004: Tell the About story with an interactive journey map

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

My background crosses several countries: I was born in Kuwait, grew up between
Kuwait, Dubai, China, and Iran, lived in Dubai again, and moved to the United
States in 2020. A paragraph of text makes that easy to skim past. The About
section should show the story in a way people remember, without hiding the
key facts (education, experience) a recruiter is looking for.

## Decision

Add an **interactive SVG world map** to the About section:

- **Home pins** for places I've lived, joined by a line that **draws itself**
  on scroll (Framer Motion).
- **Visited pins** (smaller) for places I've traveled to.
- **Clicking or pressing Enter on a pin** opens a card with the place, years, a caption, and an
  optional photo.
- The places are typed data in `src/content/about.ts` (per ADR 0003), so
  adding a place or photo means editing data, not the map code.
- The map is drawn with **`react-simple-maps`** and a simplified world
  TopoJSON file (`world-atlas` at 110m resolution).

## Accessibility and mobile

- Pins are focusable buttons with labels, so the map works with the keyboard.
- Screen readers get the stops as a plain ordered list.
- Below the `md` breakpoint, the map becomes a **vertical timeline** with the same cards,
  because a world map is too small to tap on a phone.
- The line animation is turned off when `prefers-reduced-motion` is set.

## Alternatives considered

| Option                    | Why not chosen                                                   |
| ------------------------- | ---------------------------------------------------------------- |
| Text-only timeline        | Clear, but forgettable, and doesn't show the distances involved |
| Mapbox / Leaflet          | Map tiles, API keys, and far more JavaScript than this needs   |
| 3D globe (three.js)       | Impressive, but heavy, harder to make accessible, and distracts from the content |
| Hand-drawn custom SVG     | Full control, but slow to make and hard to update              |

## Consequences

- ✅ A memorable, personal section that also shows front-end skill
- ✅ Adding places and photos later is a data change
- ⚠️ Adds `react-simple-maps` and the map data (~100 KB); the map loads only on the client,
  and only when the section scrolls into view
- ⚠️ The mobile timeline is a second layout to maintain

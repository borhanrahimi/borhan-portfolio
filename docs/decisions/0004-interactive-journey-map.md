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
- **Clicking a pin or its place button** opens a card with the place, years, a caption, and an
  optional photo.
- The places are typed data in `src/content/about.ts` (per ADR 0003), so
  adding a place or photo means editing data, not the map code.
- The map is drawn with **`d3-geo`** from a simplified world TopoJSON file
  (`world-atlas` at 110m resolution). The projection runs **on the server at
  build time**; the browser receives finished SVG paths and only ships the
  small client component that handles clicks and the line animation.

**Update 2:** the boarding pass was replaced by a sticky map with a scrolling timeline, zoom levels, and only dated routes ([ADR 0009](0009-warm-monochrome-about-story.md)).

**Update:** the map is presented as a **boarding pass**: a "KWI → SAT" header with
passenger details, the homes as numbered legs with airport codes, and a tear-off stub
listing the places visited. The data and behavior above are unchanged.

## Accessibility and mobile

- Pins close together (Kuwait, Iran, Dubai; New York, Buffalo, Toronto) are too small to
  tap reliably, so a row of **place buttons** under the map is the main control. These
  work with the keyboard and screen readers, and on phones. The SVG itself is hidden from
  screen readers; clicking a pin directly is a mouse shortcut.
- The line animation is turned off when `prefers-reduced-motion` is set.

## Alternatives considered

| Option                    | Why not chosen                                                   |
| ------------------------- | ---------------------------------------------------------------- |
| Text-only timeline        | Clear, but forgettable, and doesn't show the distances involved |
| `react-simple-maps`       | Doesn't officially support React 19, and renders the map in the browser |
| Mapbox / Leaflet          | Map tiles, API keys, and far more JavaScript than this needs   |
| 3D globe (three.js)       | Impressive, but heavy, harder to make accessible, and distracts from the content |
| Hand-drawn custom SVG     | Full control, but slow to make and hard to update              |

## Consequences

- ✅ A memorable, personal section that also shows front-end skill
- ✅ Adding places and photos later is a data change
- ⚠️ The country outlines add about 85 KB (gzipped) to the page. If Lighthouse
  flags this, switch to the land-only outline or simplify the shapes further.

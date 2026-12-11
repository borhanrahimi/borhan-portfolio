# ADR 0012: About, V3 portrait-first layout

**Status:** Accepted · 2026-12-09 · Left column and bottom strip revised in [ADR 0013](0013-about-recruiter-first.md)
**Revises:** [ADR 0011](0011-swiss-minimal-cultural-journey.md) (the About layout; the country colors and artwork stay)

## Context

Borhan designed two hybrid mockups for About. V2 put the country artwork in a large
color panel; V3 ("portrait-first") leads with his photo and keeps the country as a
smaller color card. V3 was chosen: recruiters see a face and a name first.

## Decision

- The name is the headline: "Borhan" over "Rahimi." in the selected country's color,
  then "Software engineer. Shaped by the world." and one short paragraph.
- Right side: the portrait (`/Profile.png`), with the selected country as a square
  color card over its lower-right corner. The card reuses the ADR 0011 illustrations,
  drawn in white by pointing their theme colors at white on the country color.
- The selector shows a line in each country's own color (thick when selected), the
  country's name, and its role in the story (Birthplace, Heritage, ...).
- A strip at the bottom of the screen: credentials on the left; GitHub, LinkedIn,
  and Contact on the right, each with its icon (official GitHub and LinkedIn marks,
  an envelope for Contact) so the links read at a glance. Contact opens an email
  while the Contact screen is empty. The strip replaces the four facts (education,
  location, languages, status).
- The previous About (journey map, airplane Easter egg, five-part story), its content,
  CSS, the serif font, and the map packages (`d3-geo`, `topojson-client`,
  `world-atlas`) were removed. They are in git history; the last uncommitted edits
  to them are in a git stash ("previous About ... before deletion").
- Text lives in `src/content/about.ts` (`aboutHero`) and `src/content/countries.ts`.
  With `portrait.src` empty, a "Your photo here" placeholder shows instead.

## Consequences

- ✅ Face, name, and role are visible in the first second.
- ✅ Less to download: one font family (Geist) and no map data or map libraries.
- ⚠️ Languages and "Open to full-time roles" are no longer shown in About.
- The panel labels and captions per country were later confirmed (`src/content/countries.ts`).

# ADR 0019: Scrolling is a flight

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0018](0018-flight-and-console-easter-eggs.md) (flights between countries)

## Context

Borhan wanted an Easter egg while scrolling: visible but minimal, and personal. The plane
already flies between countries in About, so scrolling continues the same story: the page
is a trip that ends where he lives now.

## Decision

- **A flight path down the right edge** (screens 1280 px and wider, where there is room
  beside the content): a dotted line with a small plane that follows the scroll position,
  smoothed by a spring.
  - The plane points down when scrolling down and turns around when scrolling back up.
  - The route already flown is drawn solid; the rest stays dotted.
  - Each section (About, Experience, Projects, Contact) is a stop that fills in once passed.
- **Landing.** At the bottom of the page a small card appears: "Landed in San Antonio, TX",
  with the local time there and "Thanks for flying with me." It shows once per visit, goes
  away when you scroll back up or press ×, and is announced politely to screen readers.
  It appears on every screen size.
- The path is decorative (`aria-hidden`) and never catches clicks. With reduced motion the
  plane follows the scroll exactly, without the spring.
- **Text** lives in `flight` in `src/content/site.ts`.

## Consequences

- Code: `src/components/FlightPath.tsx`, rendered from `src/app/page.tsx`.
- The stops are measured from the sections, so they stay right if a section grows.

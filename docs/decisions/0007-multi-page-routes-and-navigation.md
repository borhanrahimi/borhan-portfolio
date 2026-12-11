# ADR 0007: Separate pages with a shared departures-board navigation

- **Status:** Superseded by [ADR 0008](0008-single-page-with-section-navigation.md)
- **Date:** 2026-12-09

## Context

The first plan was one long scrolling page. Once About became a full screen
on its own (intro plus the boarding-pass map), stacking Experience, Projects,
and Contact underneath would make a very long page, and visitors couldn't link
straight to one section. Recruiters often want to jump directly to experience
or projects.

## Decision

- Each section is its **own route** in the App Router: `/` (About),
  `/experience`, `/projects`, `/contact`. Every route is still statically
  rendered (ADR 0001).
- A **shared navigation bar** lives in the root layout, so it stays mounted
  while pages change. It continues the travel theme from the About map:
  - Numbered items (`01 About`, `02 Experience`, …), like a departures board.
  - The active page is a black block with a small orange plane on its lower
    edge. Framer Motion's `layoutId` slides the block and plane to the
    new page, so moving between pages reads as a short "flight".
  - The live local time in San Antonio, and a résumé button that is always visible.
- Pages that aren't built yet show a placeholder ("Gate 02 · Boarding soon"),
  so the navigation is complete from day one.

## Details

- The clock uses `useSyncExternalStore` with a `null` server snapshot. It renders only
  in the browser, so there is no hydration mismatch between server and client time.
- `MotionConfig reducedMotion="user"` turns the sliding animation off for visitors
  who prefer reduced motion.
- The active link has `aria-current="page"`.
- On phones, the navigation moves to its own full-width row under the name.

## Alternatives considered

| Option | Why not chosen |
| --- | --- |
| One scrolling page with anchor links | Very long page; sections can't be shared as their own URL |
| Hamburger menu | Hides the navigation; four items fit on a phone without one |

## Consequences

- ✅ Every section has its own URL and page title (better for sharing and SEO)
- ✅ The travel theme connects the About map, the navigation, and the placeholders
- ⚠️ The navigation is a client component, so it adds a little JavaScript to every page

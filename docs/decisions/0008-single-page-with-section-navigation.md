# ADR 0008: One scrolling page, with navigation that jumps to each section

- **Status:** Accepted
- **Date:** 2026-12-09
- **Supersedes:** [ADR 0007](0007-multi-page-routes-and-navigation.md)

## Context

ADR 0007 split About, Experience, Projects, and Contact into separate routes.
In review, the preferred experience was to **scroll** through everything on
one page, while keeping navigation that takes a recruiter straight to the
section they want.

## Decision

- All sections live on `/`, each a `<section>` with an id: `#about`,
  `#experience`, `#projects`, `#contact`. Links such as `/#projects` can be shared.
- The navigation links jump to those ids. Smooth scrolling comes from CSS
  (`scroll-behavior: smooth`, turned off for reduced motion), and
  `scroll-margin-top` keeps each heading clear of the sticky navigation.
- **Scroll tracking:** an `IntersectionObserver` watches a thin band across the
  middle of the screen. Whichever section crosses it becomes active, and the
  black block and orange plane from ADR 0007 slide to that item.
- The active link uses `aria-current="location"`, the value meant for a position
  within a page.

Everything else from ADR 0007 stays: the departures-board style, the live San
Antonio clock, and the résumé button.

## Alternatives considered

| Option | Why not chosen |
| --- | --- |
| Separate routes (ADR 0007) | Visitors have to click to see more; the preferred flow is scrolling |
| Both: one page plus separate routes | Two copies of each section to keep in sync |

## Consequences

- ✅ A recruiter can scroll through everything, or jump straight to a section
- ✅ No JavaScript scrolling library; the browser does the scrolling
- ⚠️ Every section loads with the page; if it grows heavy, heavy parts can be
  loaded later, when they scroll into view

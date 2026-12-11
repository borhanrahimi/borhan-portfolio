# ADR 0018: Flights between countries and a console hello

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0017](0017-passport-easter-egg.md) (passport stamps) · [ADR 0004](0004-interactive-journey-map.md) (the original airplane idea)

## Context

Borhan liked the passport stamps and wanted more playful touches. In particular, he wanted
an airplane that flies between countries when you move from one to another (for example,
Kuwait to Iran).

## Decision

- **Flights.** When a visitor switches countries in About (by clicking or with the arrow keys),
  a small plane in the destination's color flies along an arc over the country lines. It goes
  from the tab being left to the tab being opened, tilting nose-up on take-off and nose-down
  on landing, and draws a thin contrail that fades once it lands.
  - The arc's height grows with distance (16 to 44 px), so Kuwait to the United States is a
    longer, higher flight than a hop to the next country.
  - The plane faces the way it flies (mirrored when flying left).
  - It is drawn over the page, so it adds no height. It is hidden from screen readers and
    skipped entirely for visitors who prefer reduced motion.
  - Switching again mid-flight starts a new flight from the tab being left.
- **Console hello.** Developers who open DevTools find a greeting ("Salam! You found the
  cockpit."), a hint about the passport, a link to this site's code, and the email address.
  It is logged once per page load.

## Consequences

- Code: `Flight` in `src/components/about/culture/CountrySelector.tsx` (a framer-motion
  value drives the position, tilt, and contrail together), and `src/components/ConsoleHello.tsx`,
  rendered from `src/app/page.tsx`.

# ADR 0020: Contact as the end of the flight

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0019](0019-scroll-flight-path.md) (scroll flight path) · [ADR 0017](0017-passport-easter-egg.md) (passport stamps) · [ADR 0016](0016-projects-showcase.md) (section style)

## Context

Contact is the last screen. Borhan wanted it to be special and fun, with personality and
Easter eggs, while a recruiter still finds the email in a second. The site already tells a
travel story: countries in About, a plane between them, a flight down the page that ends in
San Antonio. Contact is where that flight lands.

## Decision

- **One screen**, in the same style as Projects: "04 / Contact", a two-line title ("Let's
  build / something together."), and one line of text.
- **A boarding pass, with the email as its biggest line.** Reaching Borhan is the point of
  this screen, so the pass opens with "Gate: my inbox · Write to me", then the address set
  large (it links to email and fits one line even on a 360 px phone), then **Email me** and
  **Copy email** (with icons). Below a line, the rest of the ticket, kept small:
  - YOU ✈ SAT (from wherever you are to San Antonio), passenger, seat ("Full-time SWE"),
    and boarding ("Now");
  - a header in the style of a departures board, whose letters flip and settle from left to
    right the first time it comes into view, and a status ("On time");
  - a stub behind a dashed tear line with notches, the flight number, and a barcode drawn
    from the letters of Borhan's name.
- **A live clock** for San Antonio, with what Borhan is probably doing at that hour
  ("Probably writing code right now.") and a sun or moon. It renders only in the browser
  (no wrong time from the server) and updates every minute.
- **LinkedIn, GitHub, and Résumé** as rows with their icons and handles.
- **A footer inside the screen**: name, year, "Designed and built by me in San Antonio.",
  Source, and **Take off**, which goes back to the top while the scroll plane flies up.
- **Easter eggs:**
  - copying the email, or pressing Email me, stamps the pass "Checked in", like the
    passport stamps;
  - pressing the barcode scans it with a red laser line: "Welcome aboard. See you in my inbox.";
  - when the scroll plane lands at the bottom, the pass status changes to "Landed". The
    landing card from ADR 0019 is removed, since this screen now shows the local time.
- **Navigation:** "Get in touch" now goes to `#contact` instead of opening an email.

## Consequences

- With reduced motion the board shows its text at once, the stamp appears without a
  bounce, and the scan completes immediately.
- The hourly status lines (`contact.status`) were confirmed by Borhan on 2026-12-10.
- The departures-board line starts with its real text and flips only once in view
  (2026-12-10). It used to start scrambled on the server, while browsers with reduced
  motion showed the real text at once, which caused a hydration error.
- Removed: the parked drafts (`CopyEmail.tsx`, `Footer.tsx`), `EmptyScreen.tsx`, and
  `SectionLabel.tsx` / `SectionHeader.tsx`, which nothing used any more.
- Code: `src/components/sections/Contact.tsx`; text in `contact` in `src/content/work.ts`.

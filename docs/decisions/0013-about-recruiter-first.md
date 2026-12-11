# ADR 0013: About leads with what a recruiter needs

**Status:** Accepted · 2026-12-09
**Builds on:** [ADR 0012](0012-about-v3-portrait-first.md) (V3 portrait-first; the portrait, country card, and selector stay)

## Context

The V3 About told the personal story well, but the facts a recruiter scans for
(availability, focus, proof, and how to reach me) were small or at the bottom of the
screen, and GitHub, LinkedIn, and email were small text links. Borhan wants the page to
market him: the important information first, and clear ways to follow up.

## Decision

The left column now reads in the order a recruiter decides:

1. **Availability and focus**, above the name: an "Open to full-time roles" badge with a
   live dot in the country color, then "Software engineer · Observability & full-stack",
   and the location on the right.
2. **Name and tagline**, slightly smaller than before, to make room.
3. **Pitch:** the cultural story in one clause, then the latest roles (Costco IT, H-E-B Digital).
4. **Ways to reach me, right under the pitch:** buttons with icons. "Email me" is the solid
   main action; Résumé, GitHub, and LinkedIn are outlined. On phones they form a 2 × 2 grid.
5. **Proof in numbers:** 300+ employees using the Deli Menu Bot, Linkwell's 53 s → 2 s load
   time, and the UTSA degree. Every figure comes from `src/content/work.ts`, which is sourced
   from the résumé and the project READMEs. On phones the three facts stack as rows.
   The degree shows the UT San Antonio shield next to it, and the Linkwell figure links to the project's
   code, so a reader can check it.

The bottom strip from ADR 0012 (credentials and text links) is removed: the buttons and the
proof row replace it. The text lives in `aboutHero` in `src/content/about.ts`.

## Consequences

- ✅ In the first seconds a visitor sees who I am, that I'm available, what I've achieved,
  and one click to email, résumé, GitHub, or LinkedIn.
- ✅ Still one screen, checked at 1440 × 900, 1366 × 768, and 390 × 844 (phone, scrolls).
- ⚠️ The proof row must stay true and current: update it when the résumé changes.
- ⚠️ "Open to full-time roles" must be changed or removed once I accept an offer.

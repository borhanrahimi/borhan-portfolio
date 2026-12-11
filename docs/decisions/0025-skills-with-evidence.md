# ADR 0025: Skills that show where I used them

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0015](0015-experience-company-cards.md) (Experience cards and the Skills block) · [ADR 0010](0010-one-screen-sections.md) (one screen per section)

## Context

The Skills block under the role cards was a plain keyword list: four groups of chips in
columns of different heights, squeezed beside a narrow title. A recruiter could not tell
which skills were backed by real work and which were only listed, and the block read as an
afterthought to the cards above it.

It also had to keep the Experience section on one screen: at 1366 × 768 the section
already used all 703 px below the navigation.

## Decision

- **Evidence on hover.** Pointing at a skill:
  - names where I used it beside the title, for example "Python → File Organizer" or
    "TypeScript → H-E-B Digital · Linkwell · File Organizer";
  - outlines the matching role cards above in the accent color and fades the others;
  - for a skill with no match on the page, says "on my résumé" (the list comes from the résumé).
  Screen readers get the same places as hidden text in each skill ("(used at …)"), so
  nothing depends on hovering. No new tab stops were added.
- **The evidence is worked out, not written by hand** (`src/lib/skillEvidence.ts`). A skill
  counts as used in a role or shown project when it is in that item's `stack` (version
  numbers ignored, so "Next.js 16" counts as Next.js) or named as a whole word in one of its
  highlights. A few other spellings are listed in `ALIASES` (PostgreSQL / Postgres,
  Distributed traces / Distributed tracing). Drafted projects in `projects.later` don't
  count. When the content changes, the evidence follows; nothing can claim more than the
  page shows.
- **Layout** (`src/components/sections/Skills.tsx`): a title row (Skills, the hint or the
  evidence line, and "24 skills · 4 areas"), then the four groups across the full width.
  Each group has a hairline, an accent icon, its name, and a count (05, 06, …). The wider
  columns need two rows of chips instead of three, which pays for the title row.
- **How cards are found.** Each role card's wrapper carries `data-role="<role id>"`; the
  Skills block sets `data-skill="hit"` or `"miss"` on them, and `globals.css` draws the
  outline and the fade (no transition with reduced motion). The attribute sits on an inner
  wrapper, because the outer `Reveal` controls its own opacity.
- The hint text is `experience.skillsHint` in `src/content/work.ts`.

## Consequences

- Experience still fits one screen: 703 px at 1366 × 768, 735 px at 1280 × 800, and
  835 px at 1440 × 900; phones stack as before.
- axe-core finds no violations in light or dark mode, idle or with a skill highlighted;
  the keyboard walk still reaches all 45 controls.
- On phones the evidence line is hidden (there is no hover and the cards are off screen);
  the hidden text still gives screen readers the places.
- Some skills show no evidence on the page (JavaScript, Java, C, SQL, Tailwind CSS, Node.js,
  Express, MySQL, MongoDB, Git). Adding projects that use them, or naming them in a
  highlight, makes the evidence appear without touching the Skills code.

# ADR 0023: A Home hero and a one-screen About section, in Persian blue

**Status:** Accepted · 2026-12-10
**Supersedes:** the recruiter-first About section of [ADR 0013](0013-about-recruiter-first.md) (its pitch moves to Home)
**Builds on:** [ADR 0012](0012-about-v3-portrait-first.md) (portrait and country card) · [ADR 0010](0010-one-screen-sections.md) (one screen per section)

## Context

Borhan asked for a more modern, premium site that is easier to navigate, in phases. This
phase covers Home, About, and a small Contact update. Experience, Projects, and their
content must not change.

The first screen did two jobs at once: the recruiter pitch and the five-country story.
Recruiters want the first; the story deserves room of its own.

## Decision

- **Routes.** Everything stays on one scrolling page: the new hero, then **About right
  under it**, then Experience, Projects, and Contact exactly as before (so their flight
  path, badge, receipt, and boarding pass keep working). A separate `/about` page was tried
  first and dropped at Borhan's request: About belongs under Home and in the navigation.
- **Accent.** Persian blue is the one accent (`--accent`): #1C39BB on white, #8EA2F2 in dark
  mode (both 8:1 or more), the same values as Iran in `countries.ts`. It marks the name,
  the main buttons ("Explore my work", "Get in touch" in the nav), and the active nav item.
  The unused burnt-orange accent is gone. **The accent follows the country selected in
  About**: Persian blue (Iran) by default, then Desert Gold, Emerald, Chinese Red, or
  American Navy, using each country's text-safe shades (`inkLight` on white, `dark` in
  dark mode), so buttons and links stay readable. About sets `--site-accent-light` and
  `--site-accent-dark` on `<html>`; they are registered colors, so the change fades
  (instantly with reduced motion).
- **Home hero** (`src/components/home/Hero.tsx`), one screen, two columns:
  - left: "Open to full-time roles", the title (Software Engineer · Observability &
    Full-Stack), "Borhan / Rahimi." (in Persian blue), a one-line headline, a short
    description, a row of buttons (**Explore my work** to Projects, then **Email me**,
    **Résumé**, **GitHub**, and **LinkedIn**, so the important links are one click away),
    and the three proof numbers;
  - right: the current portrait (`/portrait.jpg`, `home.portrait.src`); a quiet placeholder
    shows only on large screens if no photo is set;
  - bottom: a navigation row, 01 About · 02 Experience · 03 Projects · 04 Contact, each
    with a short note.
- **About section** (`src/components/about/About.tsx`, `#about`), everything on one screen:
  - left: "Shaped by / five countries." (the second line in the selected country's
    color), a short story, the selected country in detail (theme, years, role,
    description, from `countries.ts`), and a compact facts row: education, languages,
    where I'm based, and engineering interests;
  - right: the portrait with the small country color card and its line art, as before;
  - bottom: the five countries. The passport Easter egg (ADR 0017) and the plane between
    countries (ADR 0018) are unchanged.
- **Contact**: the availability badge in its header, and a warmer message for recruiters
  and collaborators. Everything else stays.
- **Navigation**: Home, About, Experience, Projects, and Contact, all sections of `/`. The
  active item follows the section in view. `SiteLink` uses Next's `Link` for pages and
  plain links for section anchors, and `HashScroll` lands on the section when a link
  arrives with a hash.
- **Shared pieces**: `Availability` (the green-dot badge) in the nav, on Home, and on Contact.

## Consequences

- Home, About, and Contact each fit one screen at 1280 × 800, 1366 × 768, and
  1440 × 900; tablets and phones stack and scroll.
- The scroll flight path's stops are now Home, About, Experience, Projects, and Contact.
- The About story text and language levels (Persian · Native, English · Fluent) were
  confirmed by Borhan on 2026-12-10.

## Update (2026-12-11): the portrait on phones

On phones the Home hero stacked: name, text, buttons, numbers, and only then the portrait,
starting about 890 px down on a 390 × 844 screen and filling a screen of its own. A visitor
saw a name with no face. The job title also broke inside "Full-Stack".

- Below 1024 px a small portrait (3:4) now sits beside the name: 108 px wide on phones,
  144 px from 640 px, 176 px from 768 px. Name, face, headline, and "Explore my work" now
  fit the first screen on a 390 × 844 phone, and on a 360 × 740 one.
- The large portrait shows only beside the text on large screens, as before. Desktop is
  unchanged.
- Each copy's `sizes` asks for a tiny image where it is hidden, so phones download a
  2–5 KB portrait instead of the large one.
- The title wraps only between its parts ("Software Engineer · Observability &
  Full-Stack"), never inside a word, and on phones it is set slightly tighter to fit
  one line.

- The row of section links at the bottom of Home shows only on large screens; below that
  the header's section bar does the same job ([ADR 0014](0014-recruiter-first-navigation.md)).

Checked at 360, 390, 768, and 1366 px wide: no sideways scrolling, axe finds no
violations, and the Playwright tests pass.

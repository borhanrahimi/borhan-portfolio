# ADR 0014: Recruiter-first navigation

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0013](0013-about-recruiter-first.md) (About leads with what a recruiter needs)

## Context

The navigation was a quiet row of links with a text "Résumé" link. On phones it took
two rows (the section links wrapped under the name). After About became recruiter-first,
the navigation should give the same message on every screen: I'm available, and here is
the fastest way to reach me.

## Decision

- **One 64 px row at every size**, sticky. It has no bottom rule at the top of the page;
  the rule appears once the page scrolls.
- **Left:** "Borhan." with a green availability dot (it pulses, except with reduced motion;
  screen readers hear "Open to full-time roles").
- **Large screens:** the sections (About, Experience, Projects, Contact) with the sliding
  underline that follows the section in view; on the right, the theme switch, "Résumé"
  with its icon, and a solid **Get in touch** button.
- **Phones and tablets:** the name, **Get in touch**, and a menu button. The menu fills
  the screen: large numbered section links, Get in touch, Résumé / GitHub / LinkedIn
  with their icons, the availability line, and the theme switch. Opening it moves focus
  into it and stops the page behind it from scrolling; Escape, a link, or the button
  closes it. While it is open, the bar hides its own Get in touch.
- **Get in touch opens an email** while the Contact screen is empty; point it at
  `#contact` once Contact is built.
- The availability dot is green and round everywhere, including the badge in About.

## Consequences

- ✅ Every screen offers one click to email and one to the résumé.
- ✅ Phones get a single, uncluttered row instead of two.
- ⚠️ The availability dot and text come from `aboutHero.availability`: update them in
  one place when my situation changes.

## Update (2026-12-11): a section bar on phones and tablets

On phones the only way between sections was the menu button, and once past Home nothing
showed where you were on a page about eight screens long.

- Below 1024 px a slim bar under the header lists Home, About, Experience, Projects, and
  Contact. It stays on screen, marks the current section with an accent underline (the
  same spring as the desktop underline), and each name is a 44 px tall tap target. It fits
  without scrolling at 360 px wide; on anything narrower it scrolls sideways.
- The header grows from 65 to 109 px there. `--nav-h` is set to match in CSS before
  JavaScript loads, so sections don't shift; jumps land just under the bar.
- The full-screen menu starts under the top row and covers the bar, which is inert while
  the menu is open (the menu lists the same sections).
- Small links got taller tap areas on touch screens without moving anything (padding with
  matching negative margin): the logo, "Full résumé", "More on GitHub", and the footer's
  "Source" and "Take off".
- A Playwright test checks the bar on the phone project: tapping Projects marks it current
  and the section starts below the header.

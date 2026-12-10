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

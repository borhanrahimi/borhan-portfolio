# ADR 0010: One screen per section, with free scrolling

**Status:** Accepted · 2026-12-09
**Builds on:** [ADR 0008](0008-single-page-with-section-navigation.md) (one scrolling page)

## Context

The page had grown to about 10,000 pixels. Each part was a long scroll, and the
journey map used scroll-driven storytelling (a sticky map and a tall timeline).
Borhan wants every part to be one screen, with scrolling moving to the next.

## Decision

- Every part of the page (1.1–1.5, 02 Experience, 03 Projects, 04 Contact) is a
  `.screen`: exactly the height of the viewport below the navigation.
- Scrolling is free and smooth: no scroll snapping. (A first version used
  `scroll-snap-type: y mandatory`; it jumped from screen to screen and felt abrupt,
  so it was removed the same day.)
- Type sizes and spacing use `min(vw, vh)`, so content shrinks on short laptop
  screens instead of overflowing. Checked at 1440 × 900, 1280 × 800 and 1366 × 768.
- The journey is no longer scroll-driven: the map and a compact chapter list share
  one screen. Chapters open by click, Previous / Next, or the arrow keys.
- The footer sits inside the Contact screen, so the end of the page shows both
  (hidden while Contact is a blank placeholder).

## Consequences

- ✅ Each section reads like a page of a magazine; nothing is a long scroll.
- ✅ The journey works the same with a mouse, a keyboard, and touch.
- ⚠️ Content has a height budget. New text must fit its screen: keep highlights
  short, and recheck the three sizes above after adding content (for example the
  photo gallery in 1.4).

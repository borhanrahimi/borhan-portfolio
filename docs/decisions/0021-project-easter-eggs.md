# ADR 0021: Easter eggs in Projects

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0016](0016-projects-showcase.md) (Projects) · [ADR 0017](0017-passport-easter-egg.md) to [ADR 0020](0020-contact-boarding-pass.md) (earlier Easter eggs)

## Context

About and Contact had Easter eggs; Projects did not. Each new one should come from what
the project does, add no height (the section fits one screen), and never get in a
recruiter's way.

## Decision

- **Linkwell: save this site.** A bookmark ribbon on the screenshot. Pressing it drops the
  ribbon, turns it blue, and says "Saved. Linkwell will bring it back in 2 months.", like
  Linkwell's own Rediscover. Pressing again un-saves.
- **File Organizer: it tidies its own stack.** Pressing the app icon shakes the stack chips
  out of line, then sorts them by name with a layout animation, and a green check appears
  on the icon. Pressing again puts them back.
- With reduced motion, the shake and the reordering happen without animation.
- **Experience:** a career-trace dialog behind the "Distributed traces" skill was tried and
  removed. Experience got a lighter one instead: [ADR 0022](0022-costco-badge-flip.md).

## Consequences

- `Projects.tsx` is now a client component (it holds the two small states).
- Code: `SaveRibbon` and the organize state in `src/components/sections/Projects.tsx`;
  text in `projectEggs` in `src/content/work.ts`.

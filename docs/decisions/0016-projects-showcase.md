# ADR 0016: Projects as a two-card showcase

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0015](0015-experience-company-cards.md) (company cards) · [ADR 0010](0010-one-screen-sections.md) (one screen per section)

## Context

Projects is the third screen. Borhan wants to show two projects for now, Linkwell and File
Organizer, and add more later, eventually without editing code. A recruiter or client should
see what each project is, why it is good, and be one click from trying it or reading the code.

## Decision

- **One screen**, in the style of About and Experience: the section label with "More on
  GitHub", a one-line title ("Things I've built."), and a short introduction.
- **Two cards**, the featured one wider (7 of 12 columns) with a **Featured** badge. Each card:
  - a **picture** on top: Linkwell's app screenshot (a dark version in dark mode), File
    Organizer's demo recording (an animated GIF, shown from the top of its window);
  - the name, with the app's own icon when it has one, and what kind of thing it is;
  - one line on what it does, then three points with the results in **bold**
    (via `Emphasis`, as in Experience);
  - the stack as chips;
  - links as buttons: the first present (Live demo or Download for macOS) is the main one,
    then Code (with the GitHub icon) and Case study.
- **Pictures** are copied from each project's own repository (`public/screenshots/` in
  Linkwell, `docs/demo.gif` and `frontend/app-icon.png` in File Organizer) into
  `public/projects/`. Screenshots go through `next/image`; the GIF is served as it is.
- **Content** lives in `projects` in `src/content/work.ts`: `items` are shown in order (the
  first is featured), and `later` holds drafted projects (MyGrocery, the Student Course
  Planner) that are not shown yet. Showing one is moving it into `items`.

## Consequences

- ✅ Each project is understood in seconds and can be tried in one click.
- ✅ Fits one screen at 1280 × 800, 1366 × 768, 1440 × 900, and 1920 × 1080 (measured).
- ⚠️ Text must stay short to fit: one line of summary and three one- or two-line points.
- ⚠️ A third project will not fit beside these two on one screen; at that point, keep one
  featured card and show the others as a compact row, or let the section scroll.
- ⚠️ Pictures are copies: when a project's look changes, copy its new screenshot. Adding
  projects without editing code is listed under Future ideas in the roadmap.

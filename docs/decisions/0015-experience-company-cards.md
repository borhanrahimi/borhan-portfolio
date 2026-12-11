# ADR 0015: Experience as company cards with logos

**Status:** Accepted · 2026-12-10
**Extended by:** [ADR 0025](0025-skills-with-evidence.md) (the Skills block shows where each skill was used)
**Builds on:** [ADR 0013](0013-about-recruiter-first.md) (recruiter-first) · [ADR 0010](0010-one-screen-sections.md) (one screen per section)

## Context

With About finished, Experience is next. The parked draft used the older serif style and
showed companies by name only. Borhan wants each company recognizable at a glance, with
its logo (Costco, H-E-B), and a short account of what he did there.

## Decision

- **One screen**, in the same Swiss style as About: a section label with the years covered,
  a one-line title ("Where I've done the work."), and a short introduction.
- **Education** under the introduction: the UT San Antonio shield and
  "B.S. Computer Science · UT San Antonio · Class of 2026".
- **One card per role**, side by side on large screens and stacked on phones:
  - the **company logo** on a small white tile (logos keep their brand colors, so the tile
    stays white in dark mode too), with the dates and location beside it;
  - the company, the title, and the program (for H-E-B, Quest for Texas Best);
  - the **headline result** set apart with a rule (Costco: the Deli Menu Bot, used by more
    than 300 employees), then two supporting points.
- **Skills**, a block of its own along the bottom, under a strong rule: a "Skills" heading,
  then four areas (Observability, Languages, Frontend & backend, Data & tools), each with an
  icon and its skills as chips. The cards no longer carry their own tool tags: they repeated
  the skills and made the skills row read as "tools used in one role". The bold phrases in
  each card already name the key tools; the per-role `stack` stays in the content for later.
- **Built for skimming** (revised the same day, after a readability pass):
  - the words that matter in each result and point are **bold and dark**, the rest is grey,
    so a reader gets the story from the bold words alone. Content marks them with
    `**double asterisks**`, rendered by `src/components/ui/Emphasis.tsx`;
  - each role shows its **length** next to the dates ("Jun – Sep 2026 · 4 mos");
  - a **Full résumé ↗** link at the top, for readers who want the whole history.
- The logos are files in `public/logos/`: Costco and H-E-B from the previous site, and
  `ut-san-antonio.svg`, the shield cut from the public-domain "UT San Antonio Logo.svg" on
  Wikimedia Commons (checked for scripts before use; the shield alone reads on light and
  dark backgrounds, where the logo's navy text would not). They are SVG, shown with `next/image`, unoptimized because they are vector. Company logos are
  decorative (`alt=""`): the company name is right below each one.
- Text, logos, and the years live in `experience` in `src/content/work.ts`.

## Consequences

- ✅ A recruiter recognizes both employers instantly and sees the headline result first.
- ✅ Fits one screen at 1280 × 800, 1366 × 768, 1440 × 900, and 1920 × 1080 (measured);
  at 1024 × 768 it is about 60 px taller than the screen, which free scrolling absorbs.
- ⚠️ A third role will not fit side by side on one screen; at that point, show the two most
  relevant roles as cards and the rest as a compact list.
- ⚠️ The H-E-B card has no number yet; add one when there is a measurable result.

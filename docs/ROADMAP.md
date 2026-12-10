# Roadmap

The portfolio is being rebuilt from scratch in phases. Each phase ships through
its own pull request into `main`.

**Legend:** ✅ done · 🚧 in progress · ⏳ planned

---

## Phase 0: Foundation 🚧

Goal: a clean, documented, CI-checked starting point.

- [x] Create the `redesign` branch from `main`
- [x] Remove the previous components and start from an empty page
- [x] Write the README, roadmap, architecture doc, and first ADRs
- [x] Add a CI workflow (lint, type-check, build) and a pull request template
- [ ] Connect the repository to Vercel for preview deploys

## Phase 1: Design direction ⏳

Goal: decide how the site looks and is structured before building sections.

- [ ] Define the audience and the main goal (for example: recruiters → contact or résumé)
- [ ] Collect 2–3 reference sites and note what to borrow from each
- [x] Structure: one scrolling page, with navigation that jumps to each section ([ADR 0008](decisions/0008-single-page-with-section-navigation.md))
- [x] One screen per section, with free smooth scrolling (no snapping) ([ADR 0010](decisions/0010-one-screen-sections.md))
- [x] Swiss minimal redesign: white theme, Geist, minimal navigation ([ADR 0011](decisions/0011-swiss-minimal-cultural-journey.md))
- [x] Set design tokens: editorial palette and fonts ([ADR 0006](decisions/0006-editorial-design-system.md), revised in [ADR 0009](decisions/0009-warm-monochrome-about-story.md))
- [x] Add light and dark themes ([ADR 0009](decisions/0009-warm-monochrome-about-story.md))

## Phase 2: About Me ✅

Current version: V3 portrait-first ([ADR 0012](decisions/0012-about-v3-portrait-first.md)), recruiter-first ([ADR 0013](decisions/0013-about-recruiter-first.md)).

- [x] Availability badge and focus above the name; name, tagline, and a pitch with the latest roles
- [x] Contact buttons with icons right under the pitch: Email me (main), Résumé, GitHub, LinkedIn
- [x] Proof in numbers: 300+ Deli Menu Bot users, Linkwell 53 s → 2 s (links to the code), B.S. CS with the UT San Antonio shield
- [x] Portrait with the selected country as a color card (white line art on the country color)
- [x] Country selector: a line in each country's color, name, and role in the story
- [x] Light and dark themes, phone layout, keyboard (arrow keys between countries), reduced motion
- [x] Free smooth scrolling, no snapping ([ADR 0010](decisions/0010-one-screen-sections.md))
- [x] Clean up: removed the previous About (journey map, airplane, five-part story), its content, CSS, and map packages
- [x] Panel labels and captions per country confirmed (`src/content/countries.ts`)
- [x] Languages (Persian · English) next to the location in the top line
- Ongoing: update the availability badge and proof row whenever the résumé changes

<details>
<summary>Earlier About versions (history)</summary>

- Interactive journey map, later a dark boarding pass, with an airplane Easter egg ([ADR 0004](decisions/0004-interactive-journey-map.md), [ADR 0006](decisions/0006-editorial-design-system.md))
- Five-part story: intro, journey, today, beyond engineering, next chapter ([ADR 0009](decisions/0009-warm-monochrome-about-story.md))
- One screen with an illustrated cultural journey ([ADR 0011](decisions/0011-swiss-minimal-cultural-journey.md))

The code is in git history; uncommitted edits from the last of these are in `git stash list`
("previous About ... before deletion").

</details>

## Phase 3: Experience ✅

Redesigned in the About style ([ADR 0015](decisions/0015-experience-company-cards.md)); text in `src/content/work.ts`.

- [x] One card per role with the company logo (Costco, H-E-B) on a white tile, dates, and location
- [x] Costco IT: Observability Platform Engineering (Jun – Sep 2026), with the Deli Menu Bot as the headline result
- [x] H-E-B Digital: university–industry project (Aug 2025 – May 2026)
- [x] Headline result set apart, with two supporting points
- [x] Easy to skim: key phrases in bold, the length of each role, and a Full résumé link
- [x] Education under the introduction, with the UT San Antonio shield
- [x] Skills as their own block: heading, an icon per area, and each skill as a chip (cards no longer repeat tool tags)
- [x] Fits one screen at 1440 × 900, 1366 × 768, and 1280 × 800; stacks on phones
- [x] Easter egg: the Costco logo flips the card to my employee badge (Employee Since 2021), which prints a receipt of my path through the warehouse ([ADR 0022](decisions/0022-costco-badge-flip.md))
- Later: add a measurable result to the H-E-B card when there is one

## Phase 4: Projects 🚧

Built in the same style ([ADR 0016](decisions/0016-projects-showcase.md)); text in `projects` in `src/content/work.ts`.

- [x] Linkwell as the featured project: screenshot (light and dark), results in bold, Live demo, Code, and Case study
- [x] File Organizer beside it: app icon, the app's demo recording, Download for macOS, and Code
- [x] The stack of each project as chips, and "More on GitHub" at the top
- [x] Fits one screen at 1280 × 800, 1366 × 768, 1440 × 900, and 1920 × 1080; stacks on phones
- [ ] Add more projects later (MyGrocery and the Student Course Planner are drafted in `later`)
- [ ] Optional: a case-study page on this site for the strongest project
- [x] Easter eggs in Projects: Linkwell's bookmark ribbon saves the site, File Organizer's icon sorts its own stack ([ADR 0021](decisions/0021-project-easter-eggs.md))
- [x] Easter egg: opening all five countries in About fills a passport with stamps ([ADR 0017](decisions/0017-passport-easter-egg.md))
- [x] Easter eggs: a plane flies between countries, and a hello waits in the browser console ([ADR 0018](decisions/0018-flight-and-console-easter-eggs.md))
- [x] Easter egg: scrolling is a flight down the right edge that lands in San Antonio; click a stop to fly to a section, or drag the plane ([ADR 0019](decisions/0019-scroll-flight-path.md))

## Phase 5: Skills, Contact, and Footer ✅

Contact is the end of the flight ([ADR 0020](decisions/0020-contact-boarding-pass.md)); text in
`contact` in `src/content/work.ts`.

- [x] Show skills in context: a stack line on every role and project, plus a grouped toolkit
- [x] Contact as a boarding pass with the email as its biggest line, Email me, Copy email, a departures-board header, and a stub
- [x] Live San Antonio clock with what I'm probably doing at that hour
- [x] LinkedIn, GitHub, and résumé, each with its icon and handle
- [x] Footer inside the last screen, with "Take off" back to the top
- [x] Easter eggs: copying the email stamps "Checked in", the barcode can be scanned, and the pass says "Landed" when the scroll plane arrives
- [x] Fits one screen at 1280 × 800, 1366 × 768, and 1440 × 900; stacks on phones
- [ ] TODO(borhan): make the hourly status lines your own

## Phase 6: Navigation and Footer ✅

- [x] Recruiter-first navigation: availability dot, sliding underline, résumé, "Get in touch" button, full-screen phone menu ([ADR 0014](decisions/0014-recruiter-first-navigation.md))
- [x] "Get in touch" goes to `#contact`
- [x] Blank screens for Experience, Projects, and Contact while About is finished
- [x] Footer

## Phase 6b: Home hero and About section ✅

Redesign, part 1 ([ADR 0023](decisions/0023-home-and-about-pages.md)). Experience and Projects unchanged.

- [x] Persian blue as the one accent, in light and dark mode
- [x] Home hero: availability, title, name, pitch, buttons (Explore my work, Email me, Résumé, GitHub, LinkedIn), proof numbers, section navigation
- [x] Current portrait on Home
- [x] About as one screen under Home: the story, the selected country, education, languages, location, and interests, the portrait with its country card, the five countries, the passport
- [ ] TODO(borhan): review the About story text and add language levels if wanted
- [x] Contact: availability badge and a welcoming message
- [x] About in the navigation; every link lands on its section

## Phase 7: Polish and Launch ⏳

- [ ] Motion pass, with `prefers-reduced-motion` respected
- [ ] Accessibility audit (keyboard, screen reader, contrast); focus rings and text selection now use the ink color instead of the old orange
- [ ] SEO: metadata, Open Graph image, sitemap
- [ ] Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, and SEO
- [ ] Merge to `main`, deploy, and add the live link and a screenshot to the README

---

## Future ideas

- **Add projects without editing code.** Today a project is an entry in `projects` in
  `src/content/work.ts`. Options to explore, from simplest to most automatic:
  1. One file per project (JSON or MDX in `src/content/projects/`), read at build time.
  2. Pull projects from GitHub at build time: every public repository with a `portfolio`
     topic, using its description, homepage, topics (as the stack), and a screenshot path
     from the README; the site rebuilds on a schedule or when a repository changes.
  3. A headless CMS with a form, if non-developers should add projects.

- Blog or notes section (MDX)
- Analytics that respect privacy
- Case studies with architecture diagrams

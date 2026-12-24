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

## Phase 1: Design direction ✅

Goal: decide how the site looks and is structured before building sections.

- [x] Audience and goal: recruiters and clients; the goal is that they reach out or open the résumé ([ADR 0013](decisions/0013-about-recruiter-first.md), [ADR 0014](decisions/0014-recruiter-first-navigation.md))
- [x] ~~Collect 2–3 reference sites~~ No longer needed: the direction was set by Borhan's own mockups and feedback ([ADR 0011](decisions/0011-swiss-minimal-cultural-journey.md), [ADR 0023](decisions/0023-home-and-about-pages.md))
- [x] Structure: one scrolling page, with navigation that jumps to each section ([ADR 0008](decisions/0008-single-page-with-section-navigation.md))
- [x] One screen per section, with free smooth scrolling (no snapping) ([ADR 0010](decisions/0010-one-screen-sections.md))
- [x] Swiss minimal redesign: white theme, Geist, minimal navigation ([ADR 0011](decisions/0011-swiss-minimal-cultural-journey.md))
- [x] Set design tokens: editorial palette and fonts ([ADR 0006](decisions/0006-editorial-design-system.md), revised in [ADR 0009](decisions/0009-warm-monochrome-about-story.md))
- [x] Add light and dark themes ([ADR 0009](decisions/0009-warm-monochrome-about-story.md))

## Phase 2: About Me ✅

Current version: V3 portrait-first ([ADR 0012](decisions/0012-about-v3-portrait-first.md)). The recruiter pitch, contact buttons, and proof numbers from [ADR 0013](decisions/0013-about-recruiter-first.md) moved to the Home hero in Phase 6b.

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
- [x] Easter egg: opening all five countries fills a passport with stamps ([ADR 0017](decisions/0017-passport-easter-egg.md))
- [x] Easter eggs: a plane flies between countries, and a hello waits in the browser console ([ADR 0018](decisions/0018-flight-and-console-easter-eggs.md))
- [x] Easter egg: scrolling is a flight down the right edge that lands in San Antonio; click a stop to fly to a section, or drag the plane ([ADR 0019](decisions/0019-scroll-flight-path.md))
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
- [x] Skills show where I used them: pointing at a skill names the roles and projects and outlines the matching role cards; full-width groups with counts ([ADR 0025](decisions/0025-skills-with-evidence.md))
- [x] Fits one screen at 1440 × 900, 1366 × 768, and 1280 × 800; stacks on phones
- [x] Easter egg: the Costco logo flips the card to my employee badge (Employee Since 2021), which prints a receipt of my path through the warehouse ([ADR 0022](decisions/0022-costco-badge-flip.md)); warehouse name and number confirmed (2026-12-10)
- Later: add a measurable result to the H-E-B card when there is one

## Phase 4: Projects 🚧

Built in the same style ([ADR 0016](decisions/0016-projects-showcase.md)); text in `projects` in `src/content/work.ts`.

- [x] Linkwell as the featured project: screenshot (light and dark), results in bold, Live demo, Code, and Case study
- [x] File Organizer beside it: app icon, the app's demo recording, Download for macOS, and Code
- [x] The stack of each project as chips, and "More on GitHub" at the top
- [x] Fits one screen at 1280 × 800, 1366 × 768, 1440 × 900, and 1920 × 1080; stacks on phones
- [x] NetGuard as a third card: dashboard screenshot, Code, and Case study; three across from 1280 px wide, Linkwell spans the row below that (2026-12-24)
- [ ] Add more projects later (MyGrocery and the Student Course Planner are drafted in `later`)
- [ ] Optional: a case-study page on this site for the strongest project
- [x] Easter eggs in Projects: Linkwell's bookmark ribbon saves the site, File Organizer's icon sorts its own stack ([ADR 0021](decisions/0021-project-easter-eggs.md))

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
- [x] Hourly status lines confirmed by Borhan (2026-12-10)

## Phase 6: Navigation and Footer ✅

- [x] Recruiter-first navigation: availability dot, sliding underline, résumé, "Get in touch" button, full-screen phone menu ([ADR 0014](decisions/0014-recruiter-first-navigation.md))
- [x] "Get in touch" goes to `#contact`
- [x] Footer

## Phase 6b: Home hero and About section ✅

Redesign, part 1 ([ADR 0023](decisions/0023-home-and-about-pages.md)). Experience and Projects unchanged.

- [x] One accent, in light and dark mode: Persian blue by default, then the color of the country selected in About
- [x] Home hero: availability, title, name, pitch, buttons (Explore my work, Email me, Résumé, GitHub, LinkedIn), proof numbers, section navigation
- [x] Current portrait on Home
- [x] About as one screen under Home: the story, the selected country, education, languages, location, and interests, the portrait with its country card, the five countries, the passport
- [x] About story text confirmed, and language levels added: Persian · Native, English · Fluent (2026-12-10)
- [x] Contact: availability badge and a welcoming message
- [x] About in the navigation; every link lands on its section

## Phase 6c: Experience and Projects in the new style ⏳

Proposed, waiting on Borhan's go-ahead (Phase 6b left them unchanged on purpose).

- [ ] Bring both sections to the Home and About look; the content and Easter eggs stay the same

## Phase 7: Polish and Launch 🚧

- [x] Motion pass: every animation, the smooth scrolling, the scroll flight, and the theme cross-fade respect `prefers-reduced-motion`
- [x] Accessibility audit (2026-12-10): axe-core finds no violations in light, dark, and phone layouts, with each country selected, or with the passport open; the keyboard reaches all 45 controls in order, each with a visible focus ring
- [ ] Screen reader pass by hand (VoiceOver), which automated checks cannot replace
- [x] SEO: title, description, canonical address, Open Graph and large X/Twitter image, schema.org `Person` data, `sitemap.xml`, and `robots.txt`
- [x] Page speed (measured in Chrome, 2026-12-10): first paint 0.2 s on desktop; on a phone with a 4× slower CPU and slow 4G, largest paint 2.2 s; no layout shift
- [x] Lighthouse on the dev server (2026-12-10): Accessibility 100, Best Practices 100, SEO 100, Performance 86 (lowered by dev-only code: Next's dev tools, unminified bundles)
- [x] Lighthouse on the dev server again (2026-12-11): Performance 93, Accessibility 100, Best Practices 100, SEO 100. Fixed the one flag it raised: the theme toggle's spoken name now starts with its visible word ("Light mode, switch to dark"), so voice-control users can say what they see (WCAG 2.5.3)
- [x] Custom 404 page that matches the site and leads back home ([ADR 0024](decisions/0024-launch-readiness.md))
- [x] Privacy-friendly analytics: Vercel Web Analytics and Speed Insights, no cookies, loaded only on Vercel ([ADR 0024](decisions/0024-launch-readiness.md))
- [ ] Switch on Analytics and Speed Insights in the Vercel dashboard (after connecting the repository)
- [x] Security headers: framing, MIME sniffing, referrer, opener, and permissions policies ([ADR 0024](decisions/0024-launch-readiness.md))
- [x] Content `TODO(borhan)` items answered: none left in `src/`
- [x] Fixed a hydration error on the departures board in Contact for visitors with reduced motion (the server and browser now render the same text)
- [ ] Optional: regenerate the résumé PDF so its Author field reads "Borhan Rahimi" (it currently shows the HeadlessChrome tool that made it)
- [ ] Run Lighthouse on the production build and aim for ≥ 95 in all four categories (best on the Vercel preview)
- [x] Automated tests in CI: Playwright smoke tests (sections, errors, axe, 404, headers, theme toggle) on desktop and phone, unit tests for the skill matching, and Dependabot updates ([ADR 0026](decisions/0026-automated-tests-and-updates.md), 2026-12-11)
- [x] Dependencies brought up to date by hand in one pull request (Next.js 16.5.1, React 19.3.1, framer-motion 15, `@types/node` 22, no `npm audit` findings), and Dependabot moved to monthly grouped updates ([ADR 0026](decisions/0026-automated-tests-and-updates.md), 2026-12-11)
- [x] README rewritten for recruiters and engineers, with screenshots in `docs/assets/` (2026-12-11)
- [ ] Merge to `main`, deploy, and add the live link to the README

## Phase 8: Projects that add themselves, and design work ⏳

Planned 2026-12-10, waiting on Borhan's go-ahead (it changes the Projects section).
Goal: new work shows up on the site without editing code, and UI/UX design work from
Figma has a proper home next to the engineering projects.

### 8a. Pull code projects from GitHub

Chosen over one file per project (still written by hand) and a headless CMS (more than a
one-person site needs), because the code already lives on GitHub.

- [ ] At build time, fetch every public repository on github.com/borhanrahimi with the
      `portfolio` topic (add the topic to show a project, remove it to hide it)
- [ ] Map each repository to a project: description → summary, topics → stack, the
      "Website" field → Live demo, the repository → Code, and a picture in the repo (for
      example `docs/preview.png`) → screenshot
- [ ] Hand-written details in `src/content/work.ts` (highlights, case study link, Easter
      eggs) override GitHub's, so Linkwell and File Organizer keep their write-ups
- [ ] Order: featured projects first, then by most recent push
- [ ] Rebuild on Vercel every day (Cron and a deploy hook), so new repositories appear on
      their own; if GitHub can't be reached, the build falls back to the last saved list
- [ ] The Skills evidence (ADR 0025) picks up the new stacks automatically, for example
      Express and MongoDB → MyGrocery
- [ ] Tag MyGrocery and the Student Course Planner, then remove `projects.later`
- [ ] ADR and tests for the mapping

### 8b. Design projects and case-study pages

- [ ] Two kinds of project: `engineering` (as today) and `design`
- [ ] Design card: a large picture, my role, tools and methods (for example Figma, user
      research, prototyping), and **View case study** instead of Code or Live demo
- [ ] A case-study page per project at `/work/<slug>`, written in MDX: problem, research,
      wireframes, final design, and outcome, with frames exported from Figma
- [ ] Embed the clickable Figma prototype on the case-study page (the security headers
      from ADR 0024 only stop other sites from framing this one, so embeds work)
- [ ] The case-study pages in the sitemap, each with its own title, description, and share image
- [ ] Engineering projects can use the same page template (for example a Linkwell case
      study with architecture diagrams)
- [ ] When design work is added, update the Home headline and the Projects intro
      (for example "Software engineer who also designs"); wording is Borhan's to approve
- [ ] TODO(borhan): the first Figma project to show

### 8c. Figma thumbnails, automatically (optional, later)

- [ ] At build time, fetch fresh pictures of chosen frames through the Figma API, with a
      Figma access token stored in Vercel's environment settings (never in the code)
- [ ] Worth it once there are several design projects; until then, export the frames by hand

---

## Future ideas

- Blog or notes section (MDX)

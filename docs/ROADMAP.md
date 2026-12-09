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
- [x] Set design tokens: editorial palette and fonts ([ADR 0006](decisions/0006-editorial-design-system.md), revised in [ADR 0009](decisions/0009-warm-monochrome-about-story.md))
- [x] Add light and dark themes ([ADR 0009](decisions/0009-warm-monochrome-about-story.md))

## Phase 2: About Me 🚧

- [x] Write the first draft of the copy in `src/content/about.ts`
- [x] Decide on the journey map ([ADR 0004](decisions/0004-interactive-journey-map.md))
- [ ] Confirm the open details (status line, biography draft, "looking for" sentence, California and Canada cities)
- [ ] Choose or retake the profile photo
- [x] Redesign as a five-part story: intro, journey, today, beyond engineering, next chapter ([ADR 0009](decisions/0009-warm-monochrome-about-story.md))
- [x] Sticky journey map with a scrolling timeline, zoom levels, and only dated routes
- [x] Build the intro: greeting, tagline, summary, key facts
- [x] Build the journey map: home pins, animated line, visited pins, place cards
- [x] Place buttons under the map for keyboard, screen readers, and phones
- [x] Fit the whole About section on one screen
- [x] Airplane Easter egg that flies the whole journey
- [x] Map styled as a dark boarding pass (KWI → SAT, airport codes, barcode stub), cropped to the journey (replaced in ADR 0009)
- [x] Split-flap headline animation (removed in ADR 0009)
- [x] Call to action: Get in touch, GitHub
- [ ] Add LinkedIn URL in `src/content/site.ts`
- [ ] Add personal photos to the gallery (`gallery` in `src/content/about.ts`); it stays hidden until then
- [x] Make it responsive and accessible (alt text, contrast, heading order, keyboard)

## Phase 3: Experience ⏳

- [ ] Costco IT: Observability Platform Engineering
- [ ] H-E-B Digital: university partnership
- [ ] Describe each role by outcomes and impact, not task lists

## Phase 4: Projects ⏳

- [ ] Choose 2–4 strong projects
- [ ] For each: the problem, my role, the stack, the result, and links (code / demo)
- [ ] Optional: a case-study page for the strongest project

## Phase 5: Skills, Contact, and Footer ⏳

- [ ] Show skills in context (tied to experience and projects) instead of a long list
- [ ] Contact: email, LinkedIn, GitHub, résumé

## Phase 6: Navigation and Footer 🚧

- [x] Navigation: departures-board style, follows the section in view, live local time, résumé button
- [x] Placeholder sections for Experience, Projects, and Contact
- [ ] Footer

## Phase 7: Polish and Launch ⏳

- [ ] Motion pass, with `prefers-reduced-motion` respected
- [ ] Accessibility audit (keyboard, screen reader, contrast)
- [ ] SEO: metadata, Open Graph image, sitemap
- [ ] Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, and SEO
- [ ] Merge to `main`, deploy, and add the live link and a screenshot to the README

---

## Future ideas

- Blog or notes section (MDX)
- Analytics that respect privacy
- Case studies with architecture diagrams

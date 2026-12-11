# Architecture

This document describes how the portfolio is built and why. Major decisions are
recorded as ADRs in [`decisions/`](decisions/).

## Overview

The portfolio is a **static website**. Every page is rendered at build time,
so there is no server, database, or API to run or secure. Visitors get
pre-built HTML from a CDN, which keeps the site fast and cheap and leaves
almost nothing to break in production.

```
 Content (TypeScript)  ──►  React components  ──►  Next.js build  ──►  Static HTML/CSS/JS  ──►  Vercel CDN
   src/content/              src/components/        (SSG)                                        (preview + prod)
```

## Layers

### 1. Content: `src/content/`

All copy and data live in typed TypeScript objects, separate from the UI:
`home.ts` (the Home hero), `about.ts` (the About page story), `countries.ts` (the five countries: names, colors,
labels), `site.ts` (links, availability, and the 404 page text), and `work.ts` (Experience, Projects, and Contact text).

- Updating text means editing data, not JSX.
- TypeScript catches missing fields, such as a project without a link.
- The data can later move to MDX or a CMS without rewriting components.

See [ADR 0003](decisions/0003-content-as-typed-data.md).

### 2. Components: `src/components/`

```
components/
  Nav.tsx                    # recruiter-first navigation and phone menu (ADR 0014)
  ThemeToggle.tsx            # light / dark switch
  FlightPath.tsx             # Easter egg: the scroll flight path and landing card (ADR 0019)
  ConsoleHello.tsx           # Easter egg: a greeting in the browser console (ADR 0018)
  home/
    Hero.tsx                 # Home: the two-column hero and the section navigation (ADR 0023)
    HashScroll.tsx           # lands on /#section when arriving from another page
  about/
    About.tsx                # the About page: story, countries, facts (ADR 0023, building on 0012)
    culture/
      Artwork.tsx            # one SVG illustration per country, drawn in theme colors
      CountrySelector.tsx    # the five countries as accessible tabs, with visited stamps and flights (ADR 0018)
      Passport.tsx           # Easter egg: the stamped passport dialog (ADR 0017)
  sections/
    Experience.tsx           # section 02: role cards with company logos, education (ADR 0015)
    Skills.tsx               # the Skills block: groups, and where I used each skill (ADR 0025)
    CostcoBadge.tsx          # Easter egg: the Costco card flips to my employee badge (ADR 0022)
    Projects.tsx             # section 03: project cards with pictures and links (ADR 0016); ribbon and sort Easter eggs (ADR 0021)
    Contact.tsx              # section 04: boarding pass, local time, links, footer (ADR 0020)
  ui/
    icons.tsx                # link icons (GitHub, LinkedIn, mail, résumé) and skill-area icons
    Reveal.tsx               # fades content in when it scrolls into view
    Emphasis.tsx             # renders **bold** spans from content text
    Availability.tsx         # the "Open to full-time roles" badge
    SiteLink.tsx             # Next Link for pages, plain links for section anchors
```

- Each section reads its text from `src/content/`; components hold no copy.
- Components are **Server Components by default**. A component is marked
  `"use client"` only when it needs interactivity (the country selector, the
  theme toggle, animations), which keeps the JavaScript sent to the browser small.
- **Country colors.** Selecting a country sets three CSS variables on the About
  section (`countryVars()` in `src/content/countries.ts`). `.country-scope` in
  `globals.css` turns them into `--country` (text-safe) and `--country-art`
  (illustrations) for the current theme, so every colored element follows the
  selection without extra code. Inside the country card the illustrations are
  pointed at white instead, to draw white line art on the country color.
- **Skill evidence.** `src/lib/skillEvidence.ts` works out, from the role and project
  content, where each skill was used; the Skills block shows it on hover and outlines the
  matching role cards through their `data-role` attribute (ADR 0025).
- **Easter eggs talk through window events.** `FlightPath` fires `flight:landed` and
  `flight:departed`; the boarding pass in Contact listens and shows "Landed".

### 3. Routes: `src/app/`

The Next.js App Router handles routes, `layout.tsx` (fonts, metadata, theme),
and global styles. There is one page, Home (`page.tsx`): the hero, About, Experience, Projects, then
Contact, which ends with the footer (ADR 0023). `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`;
`layout.tsx` also holds the search metadata, the schema.org `Person` data, and Vercel
Analytics and Speed Insights (rendered only in Vercel builds). `not-found.tsx` is the custom
404 page, and `next.config.ts` adds security headers to every response ([ADR 0024](decisions/0024-launch-readiness.md)). The site's
address comes from `src/lib/siteUrl.ts` (the Vercel production domain, or localhost). Scrolling is free and smooth, with no snapping
([ADR 0010](decisions/0010-one-screen-sections.md)).

### 4. Styling: design tokens

- Colors, spacing, and fonts are defined once as **CSS custom properties**
  and mapped into Tailwind through `@theme`.
- Themes switch by changing the token values, not by restyling components.

See [ADR 0002](decisions/0002-tailwind-with-design-tokens.md).

## Quality checks

| Check          | Tool                       | Runs when            |
| -------------- | -------------------------- | -------------------- |
| Lint           | ESLint (`eslint-config-next`) | Every pull request (CI) |
| Type-check     | `tsc --noEmit`             | Every pull request (CI) |
| Build          | `next build`               | Every pull request (CI) |
| Smoke and unit tests | Playwright and axe (`npm test`, ADR 0026) | Every pull request (CI) |
| Dependency updates | Dependabot (weekly npm, monthly Actions) | Automatically    |
| Preview deploy | Vercel                     | Every pull request    |
| Performance and accessibility | Lighthouse  | Before each release   |
| Real-visitor speed and visits | Vercel Speed Insights and Web Analytics | Continuously, once deployed |

## Git workflow

- `main` always matches what is deployed.
- Work happens on short-lived branches (`redesign`, `feat/about`, and so on).
- Branches merge through pull requests after CI passes.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/)
  (`feat:`, `fix:`, `docs:`, `chore:`).

## Accessibility and performance targets

- WCAG 2.1 AA color contrast; the whole site works with a keyboard
- Animations respect `prefers-reduced-motion`
- Images go through `next/image`; fonts load through `next/font`
- Lighthouse ≥ 95 in every category

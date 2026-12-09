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

All copy and data (about text, experience, projects, links) live in typed
TypeScript objects, separate from the UI.

- Updating text means editing data, not JSX.
- TypeScript catches missing fields, such as a project without a link.
- The data can later move to MDX or a CMS without rewriting components.

See [ADR 0003](decisions/0003-content-as-typed-data.md).

### 2. Components: `src/components/`

- **Sections** (`About`, `Experience`, `Projects`, and so on) take content as props.
- **Primitives** (`Section`, `Heading`, `Button`, `Tag`) carry the design system.
- Components are **Server Components by default**. A component is marked
  `"use client"` only when it needs interactivity (theme toggle, animations),
  which keeps the JavaScript sent to the browser small.

### 3. Routes: `src/app/`

The Next.js App Router handles routes, `layout.tsx` (fonts, metadata, theme),
and global styles.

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
| Preview deploy | Vercel                     | Every pull request    |
| Performance and accessibility | Lighthouse  | Before each release   |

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

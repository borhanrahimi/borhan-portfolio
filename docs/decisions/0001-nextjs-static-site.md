# ADR 0001: Build the portfolio as a statically generated Next.js site

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

The portfolio has to load fast, rank well in search, and cost little or
nothing to host. It shows mostly fixed content that changes only when I
update it. The previous version already used Next.js, React, and TypeScript.

## Decision

Use **Next.js (App Router)** and render every page **statically at build
time**. Deploy to **Vercel**.

## Alternatives considered

| Option              | Why not chosen                                                     |
| ------------------- | ------------------------------------------------------------------ |
| Plain HTML/CSS      | No components; repeated markup becomes hard to maintain            |
| Vite + React (SPA)  | Content is rendered in the browser, which hurts SEO and first load |
| Astro               | A strong fit, but keeping Next.js reuses existing knowledge and matches common industry stacks |

## Consequences

- ✅ Fast pages served from a CDN, good SEO, no server to maintain
- ✅ Room to grow (case studies, blog) without changing frameworks
- ⚠️ Next.js is more framework than a mostly static site strictly needs

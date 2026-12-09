# ADR 0002: Style with Tailwind CSS on top of CSS design tokens

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

The site needs a consistent look, light and dark themes, and styles that are
quick to change. In the previous version, inline `style={{ background: "var(--surface)" }}`
was mixed with utility classes, which made the styling inconsistent.

## Decision

- Define colors, fonts, spacing, and radii as **CSS custom properties**
  (design tokens) in one file.
- Map them into **Tailwind CSS 4** with `@theme`, so components use only
  utility classes such as `bg-surface` and `text-muted`, with no inline styles.
- Switch themes by changing the token values.

## Consequences

- ✅ One source of truth for the visual design
- ✅ Adding or adjusting a theme takes no changes to components
- ⚠️ The tokens need to be named and agreed on before building components (Roadmap Phase 1)

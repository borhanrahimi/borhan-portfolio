# ADR 0003: Keep site content in typed data, separate from components

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

In the previous version, text such as job descriptions and project details was
written directly inside components. Changing wording meant editing JSX, and
nothing checked that every project had the same fields.

## Decision

Store all content in `src/content/` as TypeScript objects with explicit types
(for example `Experience`, `Project`). Components take this data as props and
only handle presentation.

```ts
export type Project = {
  name: string;
  summary: string;
  role: string;
  stack: string[];
  outcome: string;
  links: { code?: string; demo?: string };
};
```

## Alternatives considered

- **MDX files:** better for long-form case studies; can be added later for those.
- **Headless CMS:** too much setup for a one-person site.

## Consequences

- ✅ Copy changes never touch layout code
- ✅ The compiler catches missing or misspelled fields
- ✅ The data can move to MDX or a CMS later without rewriting components

# ADR 0026: Automated tests and dependency updates

**Status:** Accepted · 2026-12-11
**Builds on:** [ADR 0024](0024-launch-readiness.md) (404 page, headers) · [ADR 0025](0025-skills-with-evidence.md) (skill matching)

## Context

CI ran lint, a type check, and a production build on every pull request. That proves the
code compiles, not that the site works: a section could disappear, the 404 page could stop
returning 404, or a content edit could break the skill matching, and CI would stay green.
The checks that caught these problems so far (Playwright and axe scripts) were run by hand
while building and lived outside the repository.

Packages were also only updated by hand.

## Decision

- **One test tool: Playwright** (`@playwright/test`, with `@axe-core/playwright`). The tests
  run against the production build (`npm run start` on port 3100, started by the config),
  in two browsers: desktop Chrome and a phone (Pixel 7).
- **Smoke tests** (`tests/site.spec.ts`):
  - the home page returns 200, shows its heading and all five sections, and logs no errors;
  - axe finds no accessibility violations;
  - the theme toggle switches the theme, and its spoken name starts with its visible word
    (WCAG 2.5.3), desktop only because the word is hidden on phones;
  - an unknown address returns 404 with the custom page, `noindex`, and a link home;
  - the security headers are sent; `robots.txt` and `sitemap.xml` are served.
- **Unit tests** for `skillEvidence()` (`tests/skill-evidence.spec.ts`), in the same runner,
  so no second tool (such as Vitest) is needed. They run once, in the desktop project:
  - every listed skill gets an entry;
  - TypeScript is found in H-E-B Digital and Linkwell;
  - "C" and "Git" don't match inside other words;
  - every place has a valid kind and an id.
- **CI** (`.github/workflows/ci.yml`) installs Chromium and runs `npm test` after the build.
  If a test fails, the traces are kept as a download for 7 days. Node moved from 20 to 22:
  Node 20 reached end of life in April 2026, and 22 is used locally.
- **Dependabot** (`.github/dependabot.yml`): npm and GitHub Actions updates monthly, in
  groups: small updates in one pull request, major versions in another, security fixes in
  a third, at most three open at once. CI runs on each, so a green check means a small
  update is safe to merge; major versions get a look at the Vercel preview first.
  `@types/node` stays on the running Node version (22), and ESLint stays on 9 until
  `eslint-config-next` supports 10.

## Not chosen

- **Lighthouse in CI.** Scores vary from run to run on shared runners, which makes a flaky
  check. Vercel Speed Insights measures real visitors instead, and Lighthouse is run by hand
  before releases.
- **Vitest for the unit tests.** It would add a second tool and config for four tests that
  Playwright's runner handles without a browser.
- **Screenshot comparison tests.** The page animates and follows the visitor's clock and
  theme, so pictures would differ between runs without catching real bugs.

## Consequences

- `npm test` needs a production build first (`npm run build`). Locally it reuses a server
  already running on port 3100.
- CI takes about a minute longer.
- The 404 page sends `noindex` twice (Next.js adds one, the page's metadata the other).
  It is harmless; the test accepts either.

## Update (2026-12-11, same day)

Dependabot's first run opened eight pull requests, one per security fix and major version,
on a weekly schedule. That was too much for a one-person site, so the open ones were done
by hand in a single pull request instead:

- Next.js 16.5.1, React 19.3.1, and the GitHub Actions updates (merged from Dependabot);
- framer-motion 12 → 15: build, tests, and a browser pass (sections fade in, the About
  country switch, the phone menu opening and closing, no console warnings) all fine;
- `@types/node` 20 → 22, to match Node 22;
- `npm audit fix` for six advisories in build and lint tools (`npm audit` now finds none);
- ESLint 10 skipped, as above.

Dependabot then moved to monthly, grouped updates.

## Verification (2026-12-11)

15 tests pass, 5 skipped on purpose (the unit tests on the phone project, and the theme
label check on phones). Lint and `tsc --noEmit` pass.

# ADR 0024: Launch readiness: a 404 page, privacy-friendly analytics, and security headers

**Status:** Accepted · 2026-12-10
**Builds on:** [ADR 0001](0001-nextjs-static-site.md) (static site) · [ADR 0023](0023-home-and-about-pages.md) (Home hero look)

## Context

Before launch, three gaps were left:

- A mistyped or outdated link showed Next.js's default 404 page, which doesn't look like
  the site and offers no way back.
- There was no way to know whether recruiters open the site, or how fast it loads for
  them on real devices.
- Lighthouse listed missing security headers (CSP, framing protection, and others). They
  don't change any score, but anyone who checks will notice them.

## Decision

- **404 page** (`src/app/not-found.tsx`, text in `notFound` in `src/content/site.ts`).
  It has the same look as the Home hero: a small "404 · Page not found" label, "This page
  / missed its flight." with the second line in the accent color (it keeps the travel
  theme), a short explanation, and two buttons: **Back to home** and **See my work**
  (`/#experience`). It is marked `noindex`, so search engines leave it out.
- **Analytics: Vercel Web Analytics and Speed Insights** (`@vercel/analytics`,
  `@vercel/speed-insights`), added in `layout.tsx`. They use no cookies, so no consent
  banner is needed, and they measure real visitors' load speed (Core Web Vitals).
  They render only when `process.env.VERCEL === "1"`, which is true only in Vercel
  builds: their scripts are served from `/_vercel/…`, which doesn't exist on a local
  server, where they would cause console errors (and lower a local Lighthouse score).
  Both need to be switched on once in the Vercel dashboard (Analytics and Speed Insights
  tabs).
- **Security headers** on every response (`headers()` in `next.config.ts`):
  - `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`
  - `X-Frame-Options: DENY` (the same rule as `frame-ancestors`, for older browsers)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Cross-Origin-Opener-Policy: same-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
  - HSTS is not set here: Vercel adds it on its domains.

### Not chosen

- **A script CSP (`script-src`).** The page relies on inline scripts (the theme script
  that prevents a wrong-theme flash, the JSON-LD data, and Next.js's own). Allowing them
  safely needs a fresh nonce on every request, which makes every page dynamic instead of
  static (ADR 0001). The site has no login, forms, or user data, so the risk a script CSP
  guards against is small. Revisit it if the site ever adds those.
- **Google Analytics or similar.** These need cookies and a consent banner and send
  more data to third parties than a portfolio needs.

## Consequences

- Any wrong address now leads back into the site (checked: `/some/missing/page`
  returns status 404 with the custom page; axe-core finds no violations in light, dark,
  and phone layouts; "See my work" lands on Experience).
- Visit and speed data appear in the Vercel dashboard once the site is deployed there and
  both features are switched on.
- Every response carries the headers above (checked with `curl -I` on `next start`).
- The page is still fully static (`○` for every route in `next build`).

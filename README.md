# Borhan Rahimi — Portfolio

**Software engineer in San Antonio, Texas, focused on observability and full-stack web apps.**
Born in Kuwait, rooted in Iran, shaped by five countries. Open to full-time roles.

**Live site:** _coming soon_ · [Résumé (PDF)](public/Borhan_Rahimi_RESUME.pdf) · [LinkedIn](https://www.linkedin.com/in/borhanrahimi) · [GitHub](https://github.com/borhanrahimi)

![The Home screen: name, headline, contact buttons, proof numbers, and portrait](docs/assets/home-light.png)

## What's on the site

One scrolling page, where each section fits one screen:

| Section        | What you'll find                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| **Home**       | Who I am, what I'm looking for, every way to reach me, and three results in numbers                  |
| **About**      | The five countries that shaped me; the whole site's accent color changes with the country you pick   |
| **Experience** | Costco IT and H-E-B Digital, and my skills: point at one to see where I used it                      |
| **Projects**   | Linkwell (bookmark manager) and File Organizer (macOS app), with demos, code, and a case study        |
| **Contact**    | A boarding pass that ends in my inbox, and my local time in San Antonio                              |

<table>
  <tr>
    <td width="66%"><img src="docs/assets/about.png" alt="About: 'Shaped by five countries', with Kuwait selected and the page in its desert gold" /></td>
    <td width="34%"><img src="docs/assets/mobile.png" alt="The Home screen on a phone" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/assets/experience-skills.png" alt="Experience: pointing at TypeScript names H-E-B Digital, Linkwell, and File Organizer, and outlines the H-E-B card" /></td>
  </tr>
</table>

<details>
<summary><strong>Easter eggs</strong> (spoilers)</summary>

- Open all five countries in About to fill a passport with stamps.
- A small plane flies between the countries as you switch.
- Scrolling is a flight down the right edge that lands in San Antonio; click a stop, or drag the plane.
- Click the Costco logo: the card flips to my employee badge, which prints a receipt of my path through the warehouse.
- Linkwell's bookmark ribbon saves the site; File Organizer's icon sorts its own stack.
- On the boarding pass, copying the email stamps "Checked in", and the barcode can be scanned.
- Open the browser console.

</details>

## How it's built

This repository is also an example of how I work: planned in phases, documented, checked
in CI, and changed through pull requests.

| Layer     | Choice                                 | Why                                                              |
| --------- | -------------------------------------- | ---------------------------------------------------------------- |
| Framework | Next.js 16 (App Router)                | Every page is pre-built: no server, database, or API to run      |
| UI        | React 19 + React Compiler              | Server Components by default; memoization handled automatically  |
| Language  | TypeScript (strict)                    | Content and components are type-checked                          |
| Styling   | Tailwind CSS 4 + CSS custom properties | One set of design tokens, light and dark themes                  |
| Motion    | Framer Motion                          | Small animations, all turned off with `prefers-reduced-motion`   |
| Hosting   | Vercel                                 | Preview deploys, cookie-free analytics, and real-visitor speed   |

Some details worth a look:

- **Content lives in typed data, not JSX.** All text is in [`src/content/`](src/content/), so
  changing copy never touches a component ([ADR 0003](docs/decisions/0003-content-as-typed-data.md)).
- **The accent follows the story.** Picking a country sets two registered CSS colors
  (`@property`) on `<html>`, so every button and link fades to that country's color, using
  shades that keep text contrast at 4.5:1 or more ([ADR 0023](docs/decisions/0023-home-and-about-pages.md)).
- **Skills prove themselves.** Where each skill was used is worked out from the role and
  project content at build time, so the page can't claim more than it shows
  ([ADR 0025](docs/decisions/0025-skills-with-evidence.md)).
- **No theme flash.** A tiny inline script sets the saved or system theme before the first paint.
- **Launch basics:** sitemap, robots, Open Graph image, schema.org `Person` data, a custom
  404 page, and security headers ([ADR 0024](docs/decisions/0024-launch-readiness.md)).

### Quality, measured

Checked on 2026-12-10:

- **Accessibility:** axe-core finds no violations in light, dark, and phone layouts, with
  every country selected and with the passport open. The keyboard reaches all 45 controls
  in order, each with a visible focus ring.
- **Lighthouse** (development server, simulated phone): Accessibility 100, Best Practices
  100, SEO 100. Largest paint 2.0 s, no layout shift. The production score is next on the
  [roadmap](docs/ROADMAP.md).
- **CI** on every pull request: ESLint, `tsc --noEmit`, a production build, and Playwright
  tests on desktop and phone: every section loads, no accessibility violations, the 404
  page, the security headers, and the skill matching
  ([ADR 0026](docs/decisions/0026-automated-tests-and-updates.md)). Dependabot opens
  grouped update pull requests monthly.

## Run it locally

Requirements: Node.js 22+ and npm.

```bash
git clone https://github.com/borhanrahimi/borhan-portfolio.git
cd borhan-portfolio
npm install
npm run dev          # http://localhost:3000
```

| Command         | What it does                                 |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the dev server                         |
| `npm run lint`  | Run ESLint                                   |
| `npm run build` | Make a production build                      |
| `npm start`     | Serve the production build                   |
| `npm test`      | Run the smoke and unit tests (build first; `npx playwright install chromium` once) |

To change any text, edit the files in `src/content/`. Each one says which section it feeds.

## Project structure

```
src/
  app/            # The page, layout (metadata, theme), 404 page, sitemap, robots, styles
  components/     # Navigation, sections (home, about, experience, projects, contact), shared UI
  content/        # All site text and data, as typed objects
  lib/            # Helpers: the site's address, where each skill was used
docs/
  ROADMAP.md      # Phases and progress
  ARCHITECTURE.md # How the site is built and why
  decisions/      # 25 architecture decision records (ADRs)
  assets/         # Screenshots for this README
public/           # Images, logos, and the résumé PDF
```

## Documentation

- [Roadmap](docs/ROADMAP.md): what's done, what's next (including projects that add
  themselves from GitHub, and UI/UX case studies from Figma)
- [Architecture](docs/ARCHITECTURE.md): layers, components, and quality checks
- [Decision records](docs/decisions/): why the site looks and works the way it does,
  including the designs that were tried and dropped

## Contact

The fastest way to reach me is the email on the site's Contact section or on my
[résumé](public/Borhan_Rahimi_RESUME.pdf). I'm also on
[LinkedIn](https://www.linkedin.com/in/borhanrahimi) and [GitHub](https://github.com/borhanrahimi).

© 2026 Borhan Rahimi. Designed and built by me in San Antonio.

# Borhan Rahimi — Portfolio

> Personal portfolio of Borhan Rahimi, a software engineer focused on
> observability, platform reliability, and full-stack development.

**Live site:** _coming soon_ · **Status:** 🚧 Redesign in progress (see [Roadmap](docs/ROADMAP.md))

<!-- Add a screenshot once the About section ships:
![Portfolio screenshot](docs/assets/screenshot.png)
-->

## About this project

This repository is both my portfolio and an example of how I work. I'm
rebuilding it from scratch and treating it like a production project:

- **Planned:** the work is split into phases with clear scope in the [roadmap](docs/ROADMAP.md).
- **Documented:** the system design is in [ARCHITECTURE.md](docs/ARCHITECTURE.md), and each major
  choice has an [architecture decision record](docs/decisions/).
- **Checked:** every pull request runs lint, type-check, and a production build in CI.
- **Reviewed:** changes go through feature branches and pull requests, not straight to `main`.

## Tech stack

| Layer      | Choice                                  | Why                                                        |
| ---------- | --------------------------------------- | ---------------------------------------------------------- |
| Framework  | Next.js 16 (App Router)                 | Static rendering, built-in SEO metadata, and image optimization |
| UI         | React 19 + React Compiler               | Components, with memoization handled automatically          |
| Language   | TypeScript (strict)                     | Content and components are type-checked                    |
| Styling    | Tailwind CSS 4 + CSS custom properties  | One set of design tokens, with light and dark themes        |
| Motion     | Framer Motion                           | Small animations that respect `prefers-reduced-motion`      |
| Hosting    | Vercel                                  | A preview deploy for every pull request                     |

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/borhanrahimi/borhan-portfolio.git
cd borhan-portfolio
npm install
npm run dev          # http://localhost:3000
```

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run lint`  | Run ESLint                       |
| `npm run build` | Make a production build          |
| `npm start`     | Serve the production build       |

## Project structure

```
src/
  app/            # The page, root layout (with navigation), and global styles
  components/     # Navigation, page sections, and shared UI
  content/        # Site copy, links, and data as typed objects
docs/
  ROADMAP.md      # Phases and progress
  ARCHITECTURE.md # System design
  decisions/      # Architecture decision records (ADRs)
public/           # Static assets: images, résumé PDF, logos
```

## Documentation

- [Roadmap](docs/ROADMAP.md): what's done, in progress, and next
- [Architecture](docs/ARCHITECTURE.md): how the site is built and why
- [Decision records](docs/decisions/): the reasoning behind major choices

## Contact

- GitHub: [@borhanrahimi](https://github.com/borhanrahimi)
- Résumé: [PDF](public/Borhan_Rahimi_RESUME.pdf)

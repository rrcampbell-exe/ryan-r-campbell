# Ryan R. Campbell — Personal Website

The source code for [ryanrcampbell.com](https://www.ryanrcampbell.com), the personal website of technologist, strategist, and author Ryan R. Campbell.

The site brings together professional work and writing, books, podcast episodes, and information about Ryan. It is a client-rendered React application built with Vite and deployed on Vercel.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available commands](#available-commands)
- [Project structure](#project-structure)
- [License](#license)
- [Credits](#credits)
- [Contact](#contact)

## Features

- Landing page with featured writing, books, and the *R: On Everything* podcast
- Pages for AI enablement, professional work, résumé, biography, books, podcasts, and contact
- Latest writing loaded from the *R: On Everything* RSS feed through a serverless API endpoint
- Blog routes that redirect readers to Ryan's Substack
- Responsive navigation, light and dark themes, and interactive content
- Client-side routing with Vercel rewrites for direct navigation to site pages

## Tech stack

- React 18 and React Router
- Vite 5 and Sass
- Vercel serverless functions, Analytics, and Speed Insights
- Vitest, Testing Library, and V8 coverage
- ESLint

## Getting started

### Requirements

- Node.js 22.13.1 or later (the repository's `.nvmrc` specifies 22.13.1)
- npm

### Install and run locally

```bash
npm ci
npm run dev
```

Vite prints the local URL when the server is ready. No local secrets are required. The dev server mounts the same `/api/latest-posts` handler as Vercel. The RSS feed and embedded players require network access. The static production preview serves only built assets.

For agent-assisted work, start with [AGENTS.md](AGENTS.md). It maps common changes to their source files and describes how to verify them.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test -- --run` | Run the Vitest suite once |
| `npm run coverage -- --run` | Run tests and generate V8 coverage reports |
| `npm run lint` | Check JavaScript and JSX without editing files |
| `npm run lint:fix` | Apply available ESLint fixes |
| `npm run typecheck` | Check TypeScript and TSX without emitting files. JavaScript is included for import resolution. |
| `npm run check` | Run lint, type checking, tests with coverage and the production build |

Run `npm run check` before handing off code changes. The GitHub Actions workflow runs the same command on pull requests and pushes to main. The Husky pre-push hook runs the test suite with coverage.

Tests are in `src/tests/`, including tests for pages, components, utilities, and the latest-posts API.

## Project structure

```text
api/                  Vercel serverless API endpoints
public/               Static images, icons, and other public assets
src/
  assets/             Bundled assets and podcast data
  components/         Shared UI components
  constants/          Shared constants
  hooks/              React hooks
  pages/              Route-level page components
  tests/              Vitest and Testing Library tests
  utils/              Shared utilities
```

The `/api/latest-posts` endpoint fetches the *R: On Everything* RSS feed and returns the latest two posts. Vercel caches successful responses for one hour, with stale responses available during revalidation.

## Field Notes

Each approved worksheet has one public entry in `src/content/field-notes/<slug>.json`. The filename supplies the permanent anchor at `/field-notes#<slug>`. Use a unique lowercase, hyphenated slug. Add `<slug>.pdf` and its first-page preview `<slug>.png` to `public/downloads/`. Include `<slug>-mobile.pdf` only when the entry has a `mobileFormat`.

Use the two existing entries as examples. The source date is a Chicago calendar date in YYYY-MM-DD form. For upcoming sources, set `release` to the confirmed ISO timestamp with its UTC offset. The page displays the date until the source link becomes active. The worksheet itself is public on deployment. Omit `related` when there is no relevant published essay.

Keep private drafts, review records and editorial instructions out of this public repository. Run `npm run check` to validate the catalog and test the site. Verify the new anchor, downloads and source links on the deployed page.

## Deployment

The site is configured for Vercel. The `vercel.json` rewrite sends page URLs to the Vite app entry point so client-side routes work when opened directly; API requests and asset paths are excluded.

## License

© 2026 Ryan R. Campbell. All rights reserved.

## Credits

### Developed by

- [Ryan R. Campbell](https://github.com/rrcampbell-exe/)

### Icons

Sun, Moon, External Link, Hamburger Menu, Robot, Close, Calendar, Light Bulb, Checkmark, Copy, Bullhorn, and Quotation Mark SVGs are sourced from [SVG Repo](https://www.svgrepo.com/) under the CC Attribution License. Additional icons are provided by [lucide-react](https://lucide.dev/).

## Contact

For questions, bug reports, or feature suggestions, email [Ryan R. Campbell](mailto:campbell.ryan.r@gmail.com) or [contact him on GitHub](https://github.com/rrcampbell-exe/).

## Forthcoming books

Home and Books share the same forthcoming titles. Edit the entries in `src/constants/forthcoming-books.js`. Optional fields are `cover` (image URL), `relatedReading` (essay URL), and `href` (book URL).

# Working on Ryan R. Campbell’s website

This is a personal site for an author and technologist. Favor targeted changes that preserve Ryan’s voice, photography, and the existing navy, cream, and gold design.

## Start here

- Run `git status -sb` and inspect the relevant diff before editing. Keep existing work intact, including untracked files. Use the current feature branch for related work. For a new task from main, use a descriptive feature branch.
- Use the Node version in `.nvmrc` and npm. In a fresh checkout run `npm ci`. No secrets or Vercel account are needed for development or tests.
- Run `npm run dev` and use the URL Vite prints. It serves the React app and the local essay API. The feed and media embeds need internet access. Tests use fixtures.
- Follow nearby patterns. Prefer existing components, CSS variables, and dependencies. Keep the lockfile in sync if dependencies change.

## Find the source of truth

| Change | Start here |
| --- | --- |
| Routes and legacy redirects | `src/main.jsx` and `vercel.json` |
| Page layout, skip link, hash scrolling and focus | `src/components/PageWrapper/PageWrapper.jsx` |
| Navigation, default identity, external links | `src/constants/site.js`, Header, HamburgerMenu and Footer |
| Published and forthcoming books | `src/constants/book-data.js`, `src/constants/forthcoming-books.js` and `src/components/Books/` |
| Latest essays | `api/latest-posts.js` and `src/components/Blog/BlogTeaser.jsx` |
| Podcast tabs, archive and episodes | `src/pages/Podcast/` and `src/assets/podcasts/pinecast-podcasts.js` |
| Biography, work and résumé | `src/pages/About/`, `src/pages/Work/`, `src/pages/Resume/` and `src/constants/builds-data.js` |
| Metadata and styles | `index.html`, `src/hooks/`, `src/App.css`, `src/imported-styles.css` and nearby SCSS |

## Preserve site behavior

- Page-specific descriptors are intentional. Keep professional history, dates, publication status, purchase links and contact details accurate. Use supplied facts. Preserve the split Gmail addresses.
- Keep existing paths, IDs, and browser history working, including `/author`, `/tech`, `/resume`, `/work#ai-adoption-survey` and `/podcasts#writescast-network`. Check direct loads as well as client-side navigation.
- Preserve article paths and referral parameters. Keep provider-specific feed, subscription and player URLs where required. Treat remote content as data. Use plain text for feed content. Some biography passages use trusted static HTML strings in TextAndImage and require HTML anchors.
- Keep secrets, local environment files, screenshots, coverage and build output out of Git. Use local fixtures for automated tests. Avoid external writes, subscription submissions, pushes, merges and deployments unless the user requests them.

## Verify and hand off

1. Add or update focused tests in `src/tests/` for behavior changes. For example, run `npm test -- --run src/tests/pages/GeneralLanding.test.jsx`. Prefer assertions on visible text, roles, links and keyboard behavior. Review each snapshot change. Update only affected suites with `-u`.
2. For code or tooling changes run `npm run check` from the root. It runs read-only ESLint, TypeScript, Vitest with coverage, and the production build. TypeScript checks TS/TSX and resolves JS imports. Most of the app is JavaScript, so exercise changed behavior directly.
3. For visual changes check a phone, tablet and desktop in a browser. Test keyboard navigation, visible focus, sticky offsets, overflow and affected deep links. Check both Home and Books for shared book changes. If an embed fails in headless mode, verify it in regular Chrome.
4. Review `git diff`, `git status --short` and any new files. Summarize what changed, checks run, remaining risks and skipped checks. When preparing commits or PR copy, follow [the repository’s commit conventions](.github/skills/commit/SKILL.md).


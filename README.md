# portfolio-main

Aryan's portfolio — a Vite + React + TypeScript starter, ready to customise and ship.

## Quick start

Requires Node.js 20+ (any recent LTS works).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start Vite dev server with HMR            |
| `npm run build`        | Typecheck + production build to `dist/`   |
| `npm run preview`      | Serve the production build locally        |
| `npm run typecheck`    | TypeScript check only (`tsc -b`)          |
| `npm run lint`         | Lint with Oxlint                          |
| `npm run format`       | Format the repo with Prettier             |
| `npm run format:check` | Check formatting without writing          |
| `npm test`             | Run Vitest + Testing Library tests (once) |
| `npm run test:watch`   | Run tests in watch mode                   |

## Making it yours

All copy lives in one file: **`src/data/portfolio.ts`**

- `profile` — name, role, email, bio, social links
- `skills` — grouped skill lists
- `projects` — each project gets a detail page at `/projects/<slug>`
- `experience` — roles and bullet points

Replace the placeholder text and links there, add project screenshots under
`public/` if you want them, and the home page, cards, and project pages update
themselves. Page title / meta tags are in `index.html`; colours and fonts are
in `src/index.css` (`@theme`).

## Stack

- **Vite 8** + **React 19** + **TypeScript** (`tsc -b` project references)
- **React Router 7** — home (`/`), project detail (`/projects/:slug`), 404 catch-all
- **Tailwind CSS v4** via `@tailwindcss/vite`, theme tokens in CSS
- **Lucide** icons (`lucide-react`)
- **Vitest 5** + **Testing Library** + jsdom
- **Oxlint** for linting, **Prettier** for formatting

## Project layout

```text
src/
  data/portfolio.ts     # all editable content
  components/           # Header, Footer, ProjectCard, SocialLinks, SectionHeading
  pages/                # HomePage, ProjectPage, NotFoundPage
  hooks/useReveal.ts    # scroll-reveal animation (respects reduced motion)
  App.tsx               # router + layout shell
  index.css             # Tailwind theme + base styles
  __tests__/App.test.tsx
```

## Deploy

`npm run build` produces a static `dist/`. For SPA routing on static hosts
(Vercel, Netlify, Cloudflare Pages), configure a fallback to `index.html` —
Vercel/Netlify do this automatically for Vite apps.

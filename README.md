# Fawad Liaqat Portfolio

Portfolio site built with Next.js 15 as a static export. Netlify publishes it from `main`.

## Work on it

Needs Node.js 20 or newer and npm. Run from the repo root.

| Command | What it does |
|---|---|
| `npm ci` | Installs the exact versions in `package-lock.json`. Once after cloning |
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run preview` | Builds the site into `out/` and shows it at http://localhost:4173, as visitors will see it |
| `npm run build` | Builds the site into `out/` only |

## Where things are

| Path | Holds |
|---|---|
| `app/` | Pages: home, `cv`, `series/[part]`, `series-2/[part]`, not found, sitemap |
| `components/portfolio/` | Sections of the home page |
| `components/series/` | Part pages of both series |
| `content/series/`, `content/series2/` | Text and data of each part. Each has a README |
| `data/` | Everything else that is written on the site: `site.ts` (hero, about, contact), `guide.ts` (where to start), `signals.ts` (key figures), `stack.ts` (diagram), `series.ts`, `series2.ts`, `research.ts`, `projects.ts` (cards), `credentials.ts` (background) |
| `lib/`, `hooks/` | Reading the content, theme, menu, active section |
| `styles/` | CSS |
| `public/` | Files copied as they are: CV, share pictures, `_headers`, `return.js`, the Series 2 dashboard in `series-2/dashboard/` |
| `scripts/` | Preview server, CV picture and share pictures |

## Publishing

Netlify runs `npm run build` and publishes `out/`. Security headers come from `public/_headers`.

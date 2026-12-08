# Fawad Liaqat Portfolio

A modular Next.js 15 portfolio website with static export deployment.

## Quick Start

### Prerequisites
- Node.js 18.18+ (20 or 22 LTS recommended)
- npm or yarn

### Installation

```bash
npm ci
```

Installs the exact dependency versions pinned in `package-lock.json`. Run it once after cloning.

### Development

```bash
npm run dev
```

Starts the development server with Turbopack hot reload.
Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
```

Outputs a static site to `out/` directory. 
Upload `out/` to any CDN or static host.

## Project Structure

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout + metadata
│   ├── page.tsx           # Home page
│   ├── cv/page.tsx        # CV page (/cv/): image of the CV, then PDF download
│   ├── series/[part]/     # One page per Series 1 part (/series/part-N/)
│   └── series-2/[part]/   # One page per Series 2 part (/series-2/partN/)
├── components/            # React components
│   ├── landing/           # Landing zone (ZoneA)
│   ├── portfolio/         # Portfolio zone (ZoneB)
│   └── ui/                # Shared primitives
├── data/                  # Content as TypeScript
│   ├── guide.ts           # "Where to start" and the Work group hooks
│   ├── projects.ts        # Projects (fourth group in Work)
│   ├── research.ts        # Articles (third group in Work)
│   ├── series.ts          # Series parts (first group in Work)
│   ├── series2.ts         # Series 2 parts (second group in Work)
│   ├── signals.ts         # Signal strip metrics
│   └── site.ts            # Site config
├── hooks/                 # Custom React hooks
├── styles/                # CSS with custom properties
├── public/                # Static assets (copied into out/ at build)
│   ├── _headers           # Security headers for Netlify
│   ├── robots.txt         # Crawler rules
│   ├── series-2/dashboard/ # Series 2 dashboard, one file copied as is
│   └── images/            # Avatar and other images
├── next.config.ts         # Next.js configuration
├── tsconfig.json          # TypeScript config
├── package.json           # Dependencies
└── README.md              # This file
```



## Deployment

### Netlify (Recommended)
1. Connect GitHub repo to Netlify
2. Build command: `npm run build`
3. Publish directory: `out`
4. Deploy

Netlify reads `_headers` from the publish directory. It lives in `public/` and is copied into `out/` at build time.

### Vercel
1. Import GitHub repo
2. Vercel auto-detects Next.js
3. Deploy

### Any Static Host
Upload the `out/` directory after running `npm run build`.

## Security

- **No external JavaScript**: Zero third-party JS. Only Google Fonts CSS.
- **No tracking**: No analytics, pixels, or telemetry.
- **Security headers**: CSP, HSTS, X-Frame-Options, etc. in `public/_headers` (applied by Netlify; other hosts need their own header config).
- **Static export**: No server required.

## Troubleshooting

### `npm run dev` fails with "Missing script"
Make sure you're running from the project root (where `package.json` is), not a subdirectory.

### Port 3000 already in use
Run on a different port:
```bash
npm run dev -- -p 3001
```

### TypeScript errors
Ensure `node_modules` is up to date:
```powershell
Remove-Item -Recurse -Force node_modules
npm ci
```



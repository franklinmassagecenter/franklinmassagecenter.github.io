# franklinmassagecenter.com

Static site for Franklin Massage Center, built with React, TypeScript and Vite. Every page is
prerendered to plain HTML at build time and hydrated in the browser, so it's hosted on GitHub Pages
with no server.

## Development

Requires Node 22.18+ (see `.nvmrc`).

```sh
npm install
npm run dev        # dev server at http://localhost:5055
npm run build      # typecheck, build and prerender into dist/
npm run preview    # serve dist/ at http://localhost:5055
npm test           # unit tests (Vitest)
npm run lint
npm run format     # Prettier
```

In VS Code, two debug profiles open the site in the integrated browser and stop the server when the
debug session ends:

- **Build and run site in integrated browser**: runs `npm run build`, then serves `dist/` with
  `npm run preview`. This is exactly what gets deployed.
- **Run dev server (hot reload) in integrated browser**: runs `npm run dev` for live editing.

## Layout

- `src/routes.ts`: page registry (URL, title, legacy body class). Add new pages here.
- `src/pages/`: one component per page, with page-specific CSS next to it.
- `src/components/`: shared layout (header, nav, footer, sidebar) and the accordion.
- `src/data/`: therapists, therapies and testimonials. Edit these to update site content.
- `src/styles/`: the original WordPress theme and jQuery UI CSS, unchanged.
- `public/`: files copied as-is (`CNAME`, `robots.txt`, images, the intake PDF).
- `scripts/prerender.ts`: writes `dist/<page>.html` for each route.

## URLs

Each page is written as `dist/<name>.html`, which GitHub Pages serves at the extensionless
`/<name>` URL that Google indexes. Don't change a page's `path` without adding a redirect.

## Deployment

`.github/workflows/deploy.yml` builds, tests and deploys `main` to GitHub Pages. The repository's
**Settings → Pages → Source** must be set to **GitHub Actions**.

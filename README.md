# franklinmassagecenter.com

Static site for Franklin Massage Center, built with React, TypeScript and Vite. Every page is
prerendered to plain HTML at build time and hydrated in the browser, so it's hosted on GitHub Pages
with no server.

## Development

Requires Node 26+ (see `.nvmrc`).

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

- `src/routes.ts`: page registry (URL, title, and search/share description). Add new pages here.
- `src/pages/`: one component per page, with page-specific CSS next to it.
- `src/components/`: shared layout (header, mobile menu, footer, call/text bar) and page shell.
- `src/data/`: business details (phone, address, hours, prices), therapists, therapies and
  testimonials. Edit these to update site content; the header, footer, contact page and search
  engine structured data all read from `business.ts`.
- `src/styles/global.css`: design tokens (colors, type scale, spacing) and shared styles. The layout
  is mobile-first plain CSS with no framework.
- `src/assets/logo.svg`: the vector swoosh logo.
- `public/`: files copied as-is (`CNAME`, `robots.txt`, images, the intake PDF).
- `scripts/prerender.ts`: writes `dist/<page>.html` for each route, plus JSON-LD business data on
  the home page. Production builds generate `sitemap.xml` from the canonical routes and advertise
  it in `robots.txt`; preview builds don't publish a sitemap.

## URLs

Each page is written as `dist/<name>.html`, which GitHub Pages serves at the extensionless
`/<name>` URL that Google indexes. Don't change a page's `path` without adding a redirect.

To retire a URL, add it to `redirects` in `src/routes.ts`. The build writes a small stub page there
that forwards visitors (keeping any `#anchor`) and points Google at the new URL with a canonical
link and an instant meta refresh, since GitHub Pages can't send real 301s. For example,
`/services-massage` forwards to `/services`.

## Deployment

`.github/workflows/deploy.yml` builds, tests and deploys `main` to GitHub Pages. The repository's
**Settings → Pages → Source** must be set to **GitHub Actions**.

## Review previews

Cloudflare Pages builds every branch and pull request so reviewers can open changes on their own
devices. Production stays on GitHub Pages; Cloudflare is used only for previews.

- Each PR gets a preview link, posted on the PR by the Cloudflare bot.
- Each branch also gets a stable link, `https://<branch>.<project>.pages.dev`, that always shows the
  branch's latest push. This is useful for a long-running redesign branch.
- Preview builds send `X-Robots-Tag: noindex` (written by `scripts/prerender.ts` when `CF_PAGES` is
  set), and canonical tags point at franklinmassagecenter.com, so previews stay out of search results.

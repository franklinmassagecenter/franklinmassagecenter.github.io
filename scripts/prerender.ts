import { appendFile, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Mirrors RenderedPage in src/entry-server.tsx (which can't be imported here without its JSX/DOM types).
interface RenderedPage {
  id: string;
  file: string;
  title: string;
  description: string;
  canonicalUrl: string;
  structuredData?: object;
  html: string;
}

interface RenderedRedirect {
  file: string;
  to: string;
  canonicalUrl: string;
}

const root = resolve(import.meta.dirname, "..");
const distDir = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function replaceOnce(source: string, search: string, replacement: string): string {
  if (!source.includes(search)) throw new Error(`Template is missing ${search}`);
  // A function replacement avoids `$` patterns being interpreted (page text contains prices like "$70").
  return source.replace(search, () => replacement);
}

const template = await readFile(join(distDir, "index.html"), "utf8");
const { renderPages, renderRedirects } = (await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
)) as {
  renderPages: () => RenderedPage[];
  renderRedirects: () => RenderedRedirect[];
};

const pages = renderPages();
for (const page of pages) {
  const head = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(page.canonicalUrl)}" />`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(page.canonicalUrl)}" />`,
  ];
  if (page.structuredData) {
    // Escaping "<" keeps the JSON from closing the script tag early.
    const json = JSON.stringify(page.structuredData).replace(/</g, "\\u003c");
    head.push(`<script type="application/ld+json">${json}</script>`);
  }

  let html = replaceOnce(template, "<!--app-head-->", head.join("\n    "));
  html = replaceOnce(html, '<div id="root">', `<div id="root" data-page="${escapeHtml(page.id)}">`);
  html = replaceOnce(html, "<!--app-html-->", page.html);

  await writeFile(join(distDir, page.file), html);
  console.log(`prerendered ${page.file}`);
}

// GitHub Pages can't send real 301s. Google treats an instant meta refresh as a permanent
// redirect; the script also carries over #anchors (e.g. /services-massage#Cupping).
for (const r of renderRedirects()) {
  const to = escapeHtml(r.to);
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Redirecting…</title>
    <link rel="canonical" href="${escapeHtml(r.canonicalUrl)}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
    <script>location.replace(${JSON.stringify(r.to).replace(/</g, "\\u003c")} + location.search + location.hash)</script>
  </head>
  <body>
    <p>This page has moved to <a href="${to}">${to}</a>.</p>
  </body>
</html>
`;
  await writeFile(join(distDir, r.file), html);
  console.log(`wrote redirect ${r.file} -> ${r.to}`);
}

// Cloudflare Pages (used only for review previews) sets CF_PAGES; keep those copies out of search results.
if (process.env.CF_PAGES) {
  await writeFile(join(distDir, "_headers"), "/*\n  X-Robots-Tag: noindex\n");
  console.log("wrote _headers (noindex) for Cloudflare Pages preview");
} else {
  const urls = pages.map((page) => `  <url><loc>${escapeHtml(page.canonicalUrl)}</loc></url>`);
  await writeFile(
    join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
  const siteHome = pages.find((page) => page.file === "index.html");
  if (!siteHome) throw new Error("Cannot publish sitemap without a homepage");
  const sitemapUrl = new URL("sitemap.xml", siteHome.canonicalUrl);
  await appendFile(join(distDir, "robots.txt"), `\nSitemap: ${sitemapUrl.href}\n`);
}

await rm(ssrDir, { recursive: true, force: true });

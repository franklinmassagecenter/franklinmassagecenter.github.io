import { readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Mirrors RenderedPage in src/entry-server.tsx (which can't be imported here without its JSX/DOM types).
interface RenderedPage {
  id: string;
  file: string;
  title: string;
  canonicalUrl: string;
  bodyClass: string;
  html: string;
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
const { renderPages } = (await import(pathToFileURL(join(ssrDir, "entry-server.js")).href)) as {
  renderPages: () => RenderedPage[];
};

for (const page of renderPages()) {
  const head = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(page.canonicalUrl)}" />`,
  ].join("\n    ");

  let html = replaceOnce(template, "<!--app-head-->", head);
  html = replaceOnce(html, "<body>", `<body class="${escapeHtml(page.bodyClass)}">`);
  html = replaceOnce(html, '<div id="root">', `<div id="root" data-page="${escapeHtml(page.id)}">`);
  html = replaceOnce(html, "<!--app-html-->", page.html);

  await writeFile(join(distDir, page.file), html);
  console.log(`prerendered ${page.file}`);
}

// Cloudflare Pages (used only for review previews) sets CF_PAGES; keep those copies out of search results.
if (process.env.CF_PAGES) {
  await writeFile(join(distDir, "_headers"), "/*\n  X-Robots-Tag: noindex\n");
  console.log("wrote _headers (noindex) for Cloudflare Pages preview");
}

await rm(ssrDir, { recursive: true, force: true });

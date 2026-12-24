import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";
import logoUrl from "./assets/logo.svg";
import { structuredData } from "./data/business.ts";
import { SITE_URL, canonicalUrl, outputFile, pages, redirects } from "./routes.ts";

export interface RenderedRedirect {
  file: string;
  /** Site-relative target path, e.g. `/services`. */
  to: string;
  canonicalUrl: string;
}

export function renderRedirects(): RenderedRedirect[] {
  return redirects.map((r) => ({
    file: outputFile({ path: r.from }),
    to: r.to,
    canonicalUrl: SITE_URL + r.to,
  }));
}

export interface RenderedPage {
  id: string;
  file: string;
  title: string;
  description: string;
  canonicalUrl: string;
  /** JSON-LD for the page, if any. */
  structuredData?: object;
  html: string;
}

export function renderPages(): RenderedPage[] {
  return pages.map((page) => ({
    id: page.id,
    file: outputFile(page),
    title: page.title,
    description: page.description,
    canonicalUrl: canonicalUrl(page),
    structuredData:
      page.path === "/" ? structuredData(`${SITE_URL}/`, SITE_URL + logoUrl) : undefined,
    html: renderToString(
      <StrictMode>
        <App page={page} />
      </StrictMode>,
    ),
  }));
}

import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";
import logoUrl from "./assets/logo.svg";
import { structuredData } from "./data/business.ts";
import { SITE_URL, canonicalUrl, outputFile, pages } from "./routes.ts";

export interface RenderedPage {
  id: string;
  file: string;
  title: string;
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

import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";
import { canonicalUrl, outputFile, pages } from "./routes.ts";

export interface RenderedPage {
  id: string;
  file: string;
  title: string;
  canonicalUrl: string;
  bodyClass: string;
  html: string;
}

export function renderPages(): RenderedPage[] {
  return pages.map((page) => ({
    id: page.id,
    file: outputFile(page),
    title: page.title,
    canonicalUrl: canonicalUrl(page),
    bodyClass: page.bodyClass,
    html: renderToString(
      <StrictMode>
        <App page={page} />
      </StrictMode>,
    ),
  }));
}

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { findPageById, findPageByPath } from "./routes.ts";

const root = document.getElementById("root")!;
// Prerendered pages are tagged with data-page; the dev server serves the bare template instead.
const prerenderedId = root.dataset.page;
const page = prerenderedId ? findPageById(prerenderedId) : findPageByPath(location.pathname);

if (!page) {
  root.textContent = "Page not found";
} else if (prerenderedId) {
  hydrateRoot(
    root,
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
} else {
  document.title = page.title;
  document.body.className = page.bodyClass;
  createRoot(root).render(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
}

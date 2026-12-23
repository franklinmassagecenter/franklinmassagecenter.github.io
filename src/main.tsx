import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { findPageById, findPageByPath, findRedirect } from "./routes.ts";

const root = document.getElementById("root")!;
// Prerendered pages are tagged with data-page; the dev server serves the bare template instead.
const prerenderedId = root.dataset.page;
const page = prerenderedId ? findPageById(prerenderedId) : findPageByPath(location.pathname);
// Production serves prerendered redirect stubs; this covers the dev server.
const redirect = page ? undefined : findRedirect(location.pathname);

if (redirect) {
  location.replace(redirect.to + location.search + location.hash);
} else if (!page) {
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
  createRoot(root).render(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  );
}

import { StrictMode } from "react";
import { flushSync } from "react-dom";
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
  const reactRoot = createRoot(root);
  flushSync(() =>
    reactRoot.render(
      <StrictMode>
        <App page={page} />
      </StrictMode>,
    ),
  );
  // Prerendered pages get native #hash scrolling; dev renders after load, so scroll manually.
  if (location.hash) {
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }
}

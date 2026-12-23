import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: {
    // The SSR bundle is only used by scripts/prerender.ts, so it doesn't need public/ assets.
    copyPublicDir: !isSsrBuild,
  },
  server: { port: 5055, strictPort: true },
  preview: { port: 5055, strictPort: true },
  test: {
    environment: "jsdom",
  },
}));

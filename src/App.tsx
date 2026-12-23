import "./styles/global.css";
import { Layout } from "./components/Layout.tsx";
import type { Page } from "./routes.ts";

export function App({ page }: { page: Page }) {
  const { Component } = page;
  return (
    <Layout currentPath={page.path}>
      <Component />
    </Layout>
  );
}

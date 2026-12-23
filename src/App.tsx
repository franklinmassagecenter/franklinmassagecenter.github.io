import "./styles/jquery-ui/jquery-ui.css";
import "./styles/theme/style.css";
import { Layout } from "./components/Layout.tsx";
import type { Page } from "./routes.ts";

export function App({ page }: { page: Page }) {
  const { Component } = page;
  return (
    <Layout>
      <Component />
    </Layout>
  );
}

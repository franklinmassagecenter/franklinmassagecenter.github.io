import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Layout } from "./Layout.tsx";

afterEach(cleanup);

describe("Layout", () => {
  it("toggles the mobile menu and closes it on Escape", () => {
    render(<Layout currentPath="/">content</Layout>);
    const toggle = screen.getByRole("button", { name: "Menu" });
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(nav.dataset.open).toBe("false");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(nav.dataset.open).toBe("true");

    screen.getByRole("link", { name: /^Home$/ }).focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });

  it("marks only the current page's nav link", () => {
    render(<Layout currentPath="/contact">content</Layout>);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const current = nav.querySelectorAll('[aria-current="page"]');
    expect([...current].map((a) => a.textContent)).toEqual(["Contact"]);
  });
});

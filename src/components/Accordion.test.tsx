import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Accordion } from "./Accordion.tsx";

const items = [
  { key: "a", header: "Alpha", content: "Alpha body" },
  { key: "b", header: "Beta", content: "Beta body" },
];

// Inactive panels are hidden with an inline display:none, as jQuery UI did.
const isOpen = (text: string) => screen.getByText(text).style.display !== "none";

afterEach(cleanup);

describe("Accordion", () => {
  it("opens the first panel and switches panels on click", () => {
    render(<Accordion items={items} />);
    expect(isOpen("Alpha body")).toBe(true);
    expect(isOpen("Beta body")).toBe(false);

    fireEvent.click(screen.getByText("Beta"));
    expect(isOpen("Alpha body")).toBe(false);
    expect(isOpen("Beta body")).toBe(true);
  });

  it("only closes the open panel when collapsible", () => {
    const { unmount } = render(<Accordion items={items} />);
    fireEvent.click(screen.getByText("Alpha"));
    expect(isOpen("Alpha body")).toBe(true);
    unmount();

    render(<Accordion items={items} collapsible />);
    fireEvent.click(screen.getByText("Alpha"));
    expect(isOpen("Alpha body")).toBe(false);
  });

  it("toggles from the keyboard", () => {
    render(<Accordion items={items} />);
    fireEvent.keyDown(screen.getByText("Beta"), { key: "Enter" });
    expect(isOpen("Beta body")).toBe(true);
  });
});

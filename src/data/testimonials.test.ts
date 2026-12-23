import { describe, expect, it } from "vitest";
import { interleave } from "./testimonials.ts";

describe("interleave", () => {
  it("takes one item from each group in turn, skipping exhausted groups", () => {
    expect(interleave([["a1", "a2", "a3"], ["b1"], ["c1", "c2"]])).toEqual([
      "a1",
      "b1",
      "c1",
      "a2",
      "c2",
      "a3",
    ]);
  });

  it("handles no groups", () => {
    expect(interleave([])).toEqual([]);
  });
});

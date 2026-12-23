import { describe, expect, it } from "vitest";
import { THERAPIES, sortForDisplay, therapistNamesFor, type Therapist } from "./therapists.ts";

const make = (name: string, ...therapies: Therapist["therapies"]): Therapist => ({
  name,
  bio: [],
  therapies,
});

describe("sortForDisplay", () => {
  it("lists the owner first, then everyone alphabetically", () => {
    const list = [make("Zoe"), make("Robin Barbee"), make("Amy")];
    expect(sortForDisplay(list).map((t) => t.name)).toEqual(["Robin Barbee", "Amy", "Zoe"]);
  });
});

describe("therapistNamesFor", () => {
  it("returns sorted names of therapists offering the therapy", () => {
    const list = [
      make("Zoe", THERAPIES.TMJ),
      make("Amy", THERAPIES.Deep, THERAPIES.TMJ),
      make("Bob", THERAPIES.Deep),
    ];
    expect(therapistNamesFor(THERAPIES.TMJ, list)).toEqual(["Amy", "Zoe"]);
  });
});

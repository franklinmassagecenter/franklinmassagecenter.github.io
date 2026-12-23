import { describe, expect, it } from "vitest";
import {
  THERAPIES,
  sortForDisplay,
  therapistId,
  therapistNamesFor,
  therapists,
  type Therapist,
} from "./therapists.ts";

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

describe("therapistId", () => {
  it("gives every therapist a unique URL-safe id", () => {
    const ids = therapists.map((t) => therapistId(t.name));
    expect(new Set(ids).size).toBe(therapists.length);
    expect(therapistId("Robin Barbee")).toBe("robin-barbee");
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});

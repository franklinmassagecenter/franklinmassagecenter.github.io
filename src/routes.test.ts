import { describe, expect, it } from "vitest";
import { findPageByPath, outputFile, pages } from "./routes.ts";

describe("findPageByPath", () => {
  it.each(["/contact", "/contact.html", "/contact/"])("resolves %s", (path) => {
    expect(findPageByPath(path)?.id).toBe("contact");
  });

  it.each(["/", "/index.html", ""])("resolves %s to home", (path) => {
    expect(findPageByPath(path)?.id).toBe("home");
  });

  it("returns undefined for unknown paths", () => {
    expect(findPageByPath("/home")).toBeUndefined();
  });
});

describe("outputFile", () => {
  // GitHub Pages serves /foo from foo.html; these are the URLs Google has indexed.
  it("writes each page as a flat .html file matching its URL", () => {
    expect(Object.fromEntries(pages.map((p) => [p.path, outputFile(p)]))).toEqual({
      "/": "index.html",
      "/why-massage-therapy": "why-massage-therapy.html",
      "/meet-your-therapist": "meet-your-therapist.html",
      "/services": "services.html",
      "/services-massage": "services-massage.html",
      "/testimonials": "testimonials.html",
      "/partners": "partners.html",
      "/contact": "contact.html",
    });
  });
});

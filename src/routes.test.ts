import { describe, expect, it } from "vitest";
import { findPageByPath, findRedirect, outputFile, pages, redirects } from "./routes.ts";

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
      "/testimonials": "testimonials.html",
      "/partners": "partners.html",
      "/contact": "contact.html",
    });
  });
});

describe("redirects", () => {
  it.each(["/services-massage", "/services-massage.html", "/services-massage/"])(
    "forwards %s to /services",
    (path) => {
      expect(findRedirect(path)?.to).toBe("/services");
    },
  );

  it("only retires URLs that are no longer pages and points at live pages", () => {
    for (const r of redirects) {
      expect(findPageByPath(r.from)).toBeUndefined();
      expect(findPageByPath(r.to)).toBeDefined();
    }
  });
});

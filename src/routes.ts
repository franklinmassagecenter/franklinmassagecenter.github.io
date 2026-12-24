import type { ComponentType } from "react";
import { Contact } from "./pages/Contact.tsx";
import { Home } from "./pages/Home.tsx";
import { MeetYourTherapist } from "./pages/MeetYourTherapist.tsx";
import { Partners } from "./pages/Partners.tsx";
import { Services } from "./pages/Services.tsx";
import { Testimonials } from "./pages/Testimonials.tsx";
import { WhyMassageTherapy } from "./pages/WhyMassageTherapy.tsx";

export const SITE_URL = "https://franklinmassagecenter.com";

export interface Page {
  id: string;
  /** Public URL path. Each page is written to `<path>.html` so GitHub Pages serves it extensionless. */
  path: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const pages: Page[] = [
  {
    id: "home",
    path: "/",
    title: "Franklin Massage Center",
    description:
      "Franklin Massage Center offers deep tissue and sports massage in Brentwood, TN. Explore services and pricing, then call or text to book.",
    Component: Home,
  },
  {
    id: "why-massage-therapy",
    path: "/why-massage-therapy",
    title: "Franklin Massage Center | Why Massage Therapy",
    description:
      "Learn how Franklin Massage Center approaches massage therapy and explore the techniques our therapists offer in Brentwood, TN.",
    Component: WhyMassageTherapy,
  },
  {
    id: "meet-your-therapist",
    path: "/meet-your-therapist",
    title: "Franklin Massage Center | Meet Your Therapist",
    description:
      "Meet the licensed massage therapists at Franklin Massage Center and see which massage techniques each therapist offers.",
    Component: MeetYourTherapist,
  },
  {
    id: "services",
    path: "/services",
    title: "Franklin Massage Center | Services",
    description:
      "Compare massage services, session prices, and packages at Franklin Massage Center, and see which therapists offer each service.",
    Component: Services,
  },
  {
    id: "testimonials",
    path: "/testimonials",
    title: "Franklin Massage Center | Testimonials",
    description: "Read what clients say about their massage sessions at Franklin Massage Center.",
    Component: Testimonials,
  },
  {
    id: "partners",
    path: "/partners",
    title: "Franklin Massage Center | Partners",
    description:
      "Get to know Franklin Massage Center's local partners in fitness, wellness, and physical therapy.",
    Component: Partners,
  },
  {
    id: "contact",
    path: "/contact",
    title: "Franklin Massage Center | Contact",
    description:
      "Find Franklin Massage Center's Brentwood address, directions, hours, and new-client form. Call or text to schedule a massage.",
    Component: Contact,
  },
];

export interface Redirect {
  from: string;
  to: string;
}

/** Retired URLs that Google has indexed. Each gets a stub page that forwards to `to`. */
export const redirects: Redirect[] = [{ from: "/services-massage", to: "/services" }];

export function outputFile(page: Pick<Page, "path">): string {
  return page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
}

function normalizePath(pathname: string): string {
  return (
    pathname
      .replace(/\/index\.html$/, "/")
      .replace(/\.html$/, "")
      .replace(/(.)\/+$/, "$1") || "/"
  );
}

export function findRedirect(pathname: string): Redirect | undefined {
  const normalized = normalizePath(pathname);
  return redirects.find((r) => r.from === normalized);
}

export function canonicalUrl(page: Page): string {
  return SITE_URL + page.path;
}

export function findPageById(id: string | undefined): Page | undefined {
  return pages.find((p) => p.id === id);
}

/** Matches `/contact`, `/contact.html` and `/contact/` (the dev server serves all three). */
export function findPageByPath(pathname: string): Page | undefined {
  const normalized = normalizePath(pathname);
  return pages.find((p) => p.path === normalized);
}

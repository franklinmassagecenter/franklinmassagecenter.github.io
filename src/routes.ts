import type { ComponentType } from "react";
import { Contact } from "./pages/Contact.tsx";
import { Home } from "./pages/Home.tsx";
import { MeetYourTherapist } from "./pages/MeetYourTherapist.tsx";
import { Partners } from "./pages/Partners.tsx";
import { Services } from "./pages/Services.tsx";
import { ServicesMassage } from "./pages/ServicesMassage.tsx";
import { Testimonials } from "./pages/Testimonials.tsx";
import { WhyMassageTherapy } from "./pages/WhyMassageTherapy.tsx";

export const SITE_URL = "https://franklinmassagecenter.com";

export interface Page {
  id: string;
  /** Public URL path. Each page is written to `<path>.html` so GitHub Pages serves it extensionless. */
  path: string;
  title: string;
  Component: ComponentType;
}

export const pages: Page[] = [
  {
    id: "home",
    path: "/",
    title: "Franklin Massage Center",
    Component: Home,
  },
  {
    id: "why-massage-therapy",
    path: "/why-massage-therapy",
    title: "Franklin Massage Center | Why Massage Therapy",
    Component: WhyMassageTherapy,
  },
  {
    id: "meet-your-therapist",
    path: "/meet-your-therapist",
    title: "Franklin Massage Center | Meet Your Therapist",
    Component: MeetYourTherapist,
  },
  {
    id: "services",
    path: "/services",
    title: "Franklin Massage Center | Services",
    Component: Services,
  },
  {
    id: "services-massage",
    path: "/services-massage",
    title: "Franklin Massage Center | Services \u2013 Massage",
    Component: ServicesMassage,
  },
  {
    id: "testimonials",
    path: "/testimonials",
    title: "Franklin Massage Center | Testimonials",
    Component: Testimonials,
  },
  {
    id: "partners",
    path: "/partners",
    title: "Franklin Massage Center | Partners",
    Component: Partners,
  },
  {
    id: "contact",
    path: "/contact",
    title: "Franklin Massage Center | Contact",
    Component: Contact,
  },
];

export function outputFile(page: Page): string {
  return page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
}

export function canonicalUrl(page: Page): string {
  return SITE_URL + page.path;
}

export function findPageById(id: string | undefined): Page | undefined {
  return pages.find((p) => p.id === id);
}

/** Matches `/contact`, `/contact.html` and `/contact/` (the dev server serves all three). */
export function findPageByPath(pathname: string): Page | undefined {
  const normalized =
    pathname
      .replace(/\/index\.html$/, "/")
      .replace(/\.html$/, "")
      .replace(/(.)\/+$/, "$1") || "/";
  return pages.find((p) => p.path === normalized);
}

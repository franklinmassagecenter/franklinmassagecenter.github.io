import type { ReactNode } from "react";
import { smsHref, telHref } from "../data/business.ts";
import { MessageIcon, PhoneIcon } from "./Icons.tsx";
import { ProvenResults } from "./ProvenResults.tsx";
import "./InteriorPage.css";

interface InteriorPageProps {
  heading: string;
  /** Short line under the heading. */
  intro?: ReactNode;
  /** Hide the Proven Results sidebar, e.g. on pages that need the full width. */
  sidebar?: boolean;
  children: ReactNode;
}

export function InteriorPage({ heading, intro, sidebar = true, children }: InteriorPageProps) {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <h1>{heading}</h1>
          {intro && <p className="lead">{intro}</p>}
        </div>
      </header>

      <div className={`container page-body${sidebar ? " page-body--sidebar" : ""}`}>
        <div className="page-body__content">{children}</div>
        {sidebar && (
          <aside className="page-body__aside">
            <ProvenResults />
            <BookCard />
          </aside>
        )}
      </div>
    </>
  );
}

export function BookCard() {
  return (
    <section className="card book-card" aria-labelledby="book-card-heading">
      <h2 id="book-card-heading">Ready to book?</h2>
      <p>Call or text us to schedule your appointment.</p>
      <div className="btn-row">
        <a className="btn btn--primary" href={telHref}>
          <PhoneIcon />
          Call
        </a>
        <a className="btn btn--secondary" href={smsHref}>
          <MessageIcon />
          Text
        </a>
      </div>
    </section>
  );
}

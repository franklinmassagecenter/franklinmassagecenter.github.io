import logoUrl from "../assets/logo.svg";
import { MessageIcon, PhoneIcon } from "../components/Icons.tsx";
import { BookCard } from "../components/InteriorPage.tsx";
import { ProvenResults } from "../components/ProvenResults.tsx";
import { business, prices, smsHref, telHref } from "../data/business.ts";
import { interleave, testimonialGroups } from "../data/testimonials.ts";
import "./Home.css";

// Badges come in different shapes: `contain` keeps wide ones uncropped on a matching background,
// and `scale` zooms past built-in margins.
const awards: { file: string; alt: string; contain?: string; scale?: number }[] = [
  { file: "bestof2017.JPG", alt: "Nashville Fit Magazine Best of 2017" },
  { file: "bestof2020.JPG", alt: "Nashville Fit Magazine's Best of 2020" },
  { file: "sizzle2021.JPG", alt: "2021 Winner, The Sizzle Awards", contain: "#000" },
  { file: "bestof2022.JPG", alt: "Nashville Fit Magazine's Best of 2022" },
  { file: "sizzle2022.JPG", alt: "2022 Winner, Sizzle Awards", scale: 1.3 },
];

const highlights = interleave(testimonialGroups)
  .filter((t) => t.text.length < 320)
  .slice(0, 3);

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__inner">
          <div className="home-hero__text">
            <p className="eyebrow">{business.name}</p>
            <h1>Deep tissue &amp; sports massage in Brentwood</h1>
            <p className="lead">
              That nagging pain has a source. Our licensed therapists find it and work it loose, so
              you can get back to training and feel like yourself again.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={telHref}>
                <PhoneIcon />
                Call {business.phone.display}
              </a>
              <a className="btn btn--secondary" href={smsHref}>
                <MessageIcon />
                Text to book
              </a>
            </div>
            <a className="text-link home-hero__services" href="/services">
              See services &amp; pricing &rarr;
            </a>
          </div>
          <div className="home-hero__logo">
            <img src={logoUrl} alt="" width={824} height={645} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="welcome-heading">
        <div className="container home-welcome">
          <div className="prose">
            <h2 id="welcome-heading">Massage that gets to the root of it</h2>
            <p>
              Every session starts with a conversation about what hurts and what you want out of
              your time on the table. Pain often shows up far from where it starts, so we follow it
              back to the source and focus our work there.
            </p>
            <p>
              Our therapists specialize in deep tissue massage and myofascial release, and between
              them they also offer cupping, Graston, ashiatsu, prenatal massage, and lymphatic
              drainage. Not sure what you need? Tell us when you call and we&apos;ll match you with
              the right therapist, or browse the <a href="/services">full list of services</a>.
            </p>
            <p>
              Local runners know us well. We&apos;re partners with Fleet Feet and the Nolensville
              Running Club, and we work alongside Barry Hill Chiropractic and Wellness, Nashville
              Physical Therapy, and orthopedic specialists across the area.
            </p>
          </div>
          <ProvenResults />
        </div>
      </section>

      <section className="home-awards" aria-labelledby="awards-heading">
        <div className="container">
          <h2 id="awards-heading" className="home-awards__heading">
            Five-time award winner
          </h2>
          <p className="home-awards__lead">
            Nashville Fit Magazine readers voted us Best of in 2017, 2020, and 2022, and we took
            home Sizzle Awards in 2021 and 2022.
          </p>
          <ul className="home-awards__list">
            {awards.map((award) => (
              <li
                key={award.file}
                className={award.contain ? "home-awards__contain" : undefined}
                style={award.contain ? { backgroundColor: award.contain } : undefined}
              >
                <img
                  src={`/images/${award.file}`}
                  alt={award.alt}
                  loading="lazy"
                  style={award.scale ? { scale: String(award.scale) } : undefined}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="pricing-heading">
        <div className="container home-pricing">
          <div>
            <h2 id="pricing-heading">Book the time you need</h2>
            <p className="lead">
              Sessions run from 30 minutes to 2 hours, priced by length. Coming in regularly? A
              five-session package saves you $25.
            </p>
            <a className="btn btn--secondary" href="/services">
              See all services
            </a>
          </div>
          <ul className="price-list card">
            {prices.map((p) => (
              <li key={p.length}>
                <span>{p.length}</span>
                <strong>{p.price}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="home-section-head">
            <h2 id="reviews-heading">Hear it from our clients</h2>
            <a className="text-link" href="/testimonials">
              Read all testimonials &rarr;
            </a>
          </div>
          <div className="home-reviews">
            {highlights.map((t) => (
              <figure key={t.text} className="card">
                <blockquote>
                  <p>{t.text}</p>
                </blockquote>
                <figcaption>{t.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container home-cta">
          <BookCard />
        </div>
      </section>
    </>
  );
}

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
              Our experienced Licensed Massage Therapists provide personalized therapeutic care for
              athletes, people with chronic pain, and anyone seeking stress relief.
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
            <h2 id="welcome-heading">Welcome</h2>
            <p>
              Our mission is to provide high-quality, personalized therapeutic care for every
              client. Our therapists specialize in deep tissue massage and myofascial release, along
              with a variety of evidence-informed modalities.
            </p>
            <p>
              We take a comprehensive approach, working to identify the underlying patterns behind
              your pain. The goal is relief that lasts and easier movement day to day.
            </p>
            <p>
              We&apos;re honored to collaborate with community partners like Fleet Feet and the
              Nolensville Running Club, and we maintain strong professional relationships with Barry
              Hill Chiropractic and Wellness, Nashville Physical Therapy, top personal trainers, and
              orthopedic specialists throughout the region.
            </p>
            <p>
              Whether you&apos;re recovering from an injury, preparing for an event, or managing
              chronic pain, we&apos;re committed to the highest standard of care. See our{" "}
              <a href="/services">services &amp; pricing</a> to find the right massage for you, then
              call or text to book.
            </p>
          </div>
          <ProvenResults />
        </div>
      </section>

      <section className="home-awards" aria-labelledby="awards-heading">
        <div className="container">
          <h2 id="awards-heading" className="home-awards__heading">
            Award-winning care
          </h2>
          <p className="home-awards__lead">
            Our dedication to excellence and compassionate service has earned us Nashville Fit
            Magazine&apos;s Best of 2017, 2020, and 2022, and Sizzle Awards in 2021 and 2022.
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
            <h2 id="pricing-heading">Services &amp; pricing</h2>
            <p className="lead">Sessions run from 30 minutes to 2 hours.</p>
            <div className="btn-row">
              <a className="btn btn--secondary" href="/services">
                See all services
              </a>
              <a className="btn btn--secondary" href="/services#prices">
                View prices &amp; packages
              </a>
            </div>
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
            <h2 id="reviews-heading">What our clients say</h2>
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

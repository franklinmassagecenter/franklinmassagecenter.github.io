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
              Whether you&apos;re training for a race, recovering from an injury, or carrying too
              much stress, our licensed therapists find the source of your pain and help you move
              freely again.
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
            <h2 id="welcome-heading">Massage with a purpose</h2>
            <p>
              Every session starts with your goals. Our Licensed Massage Therapists specialize in
              deep tissue massage, myofascial release, and other evidence-informed techniques, and
              tailor each treatment to athletes, people living with chronic pain, and anyone who
              needs to unwind.
            </p>
            <p>
              We look past the sore spot to the patterns behind it, so you leave with more than a
              few hours of relief: easier movement, less pain, and a better quality of life.
            </p>
            <p>
              We work alongside Fleet Feet, Nolensville Running Club, Barry Hill Chiropractic and
              Wellness, Nashville Physical Therapy, and trusted trainers and orthopedic specialists
              across the region, so your care fits into the bigger picture.
            </p>
          </div>
          <ProvenResults />
        </div>
      </section>

      <section className="home-awards" aria-labelledby="awards-heading">
        <div className="container">
          <h2 id="awards-heading" className="home-awards__heading">
            Recognized across Nashville
          </h2>
          <p className="home-awards__lead">
            Nashville Fit Magazine&apos;s Best of 2017, 2020, and 2022, and a Sizzle Awards winner
            in 2021 and 2022.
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
            <p className="eyebrow">Services &amp; Pricing</p>
            <h2 id="pricing-heading">Simple, upfront pricing</h2>
            <p className="lead">
              Pick a session length and we&apos;ll tailor the work to you, from deep tissue and
              sports massage to cupping, prenatal, and lymphatic drainage. Save with five-session
              packages.
            </p>
            <a className="btn btn--secondary" href="/services-massage">
              See all services
            </a>
          </div>
          <ul className="home-pricing__list card">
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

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
            <p className="eyebrow">{business.name} &middot; Brentwood, TN</p>
            <h1>{business.tagline}</h1>
            <p className="lead">
              Licensed Massage Therapists treating athletes, chronic pain, and everyday stress, with
              care focused on lasting relief.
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
              Services &amp; Pricing &rarr;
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
            <h2 id="welcome-heading">Welcome!</h2>
            <p>
              Our mission is to provide high-quality, personalized therapeutic care for every
              individual we serve. Our experienced Licensed Massage Therapists specialize in Deep
              Tissue Massage, Myofascial Release, and a variety of evidence-informed modalities
              designed to address the needs of athletes, individuals with chronic pain, and those
              seeking stress reduction and overall wellness.
            </p>
            <p>
              At Franklin Massage Center, we take a comprehensive approach to care, working to
              identify underlying patterns of dysfunction, alleviate pain, and promote lasting
              improvements in movement, function, and quality of life. Our dedication to clinical
              excellence and compassionate service has earned us the distinction of being voted
              &quot;Best Massage&quot; for three consecutive years in the Nashville Scene&apos;s{" "}
              <em>Best of Nashville</em>.
            </p>
            <p>
              We are honored to collaborate with community partners such as Fleet Feet and
              Nolensville Running Club, and maintain strong professional relationships with Barry
              Hill Chiropractic and Wellness, as well as Nashville Physical Therapy, top personal
              trainers, and orthopedic specialists throughout the region. Whether you are recovering
              from injury, preparing for an athletic event, managing chronic pain, or pursuing
              greater well-being, we are committed to delivering the highest standard of care to
              support your goals.
            </p>
            <p>
              Click on <a href="/services">Services &amp; Pricing</a> to see which type of massage
              will best suit your needs, then call or text to schedule your appointment today!
            </p>
          </div>
          <ProvenResults />
        </div>
      </section>

      <section className="home-awards" aria-labelledby="awards-heading">
        <div className="container">
          <h2 id="awards-heading" className="home-awards__heading">
            Award-winning massage
          </h2>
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
            <h2 id="pricing-heading">Therapeutic massage, tailored to you</h2>
            <p className="lead">
              Deep Tissue, Sports, Swedish, Cupping, Lymphatic Drainage, Prenatal, Ashiatsu,
              Graston, Myofascial Release, TMJ, Craniosacral, Neuromuscular, and more.
            </p>
            <a className="btn btn--secondary" href="/services-massage">
              Explore our services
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

import { Fragment } from "react";
import { InteriorPage } from "../components/InteriorPage.tsx";
import { business, packageSavings, packages, prices } from "../data/business.ts";
import { visibleServices } from "../data/services.tsx";
import { THERAPIES, therapistId, therapistNamesFor } from "../data/therapists.ts";
import "./Services.css";

export function Services() {
  return (
    <InteriorPage
      heading="Services"
      intro="We specialize in therapeutic massage. Each therapist offers a different combination of modalities, so check with our receptionist about availability for a specific treatment. Pick a service to read more, or jump to prices."
      sidebar={false}
    >
      <div className="services-layout">
        <nav className="services-layout__nav" aria-labelledby="services-nav-heading">
          <h2 id="services-nav-heading">On this page</h2>
          <a className="btn btn--secondary services-prices-link" href="#prices">
            Prices &amp; packages
          </a>
          <ul className="term-list services-jump">
            {visibleServices.map((s) => (
              <li key={s.therapy}>
                <a href={`#${s.therapy}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="services">
            {visibleServices.map((service) => (
              <article key={service.therapy} id={service.therapy} className="card service prose">
                <h2>{service.title}</h2>
                {service.body}
                <p className="service__therapists">
                  <b>Therapists: </b>
                  {therapistNamesFor(THERAPIES[service.therapy]).map((name, i) => (
                    <Fragment key={name}>
                      {i > 0 && ", "}
                      <a href={`/meet-your-therapist#${therapistId(name)}`}>{name}</a>
                    </Fragment>
                  ))}
                </p>
              </article>
            ))}
          </div>

          <section id="prices" className="pricing" aria-labelledby="prices-heading">
            <h2 id="prices-heading">Prices</h2>
            <ul className="price-list card">
              {prices.map((p) => (
                <li key={p.length}>
                  <span>{p.length} service</span>
                  <strong>{p.price}</strong>
                </li>
              ))}
            </ul>

            <div className="pricing__extras">
              <section className="card">
                <h3>Packages</h3>
                <p>
                  Save {packageSavings.discount} ({packageSavings.perMassage} per massage) when you
                  purchase a package of {packageSavings.packageSize}:
                </p>
                <ul className="pricing__packages">
                  {packages.map((p) => (
                    <li key={p.name}>
                      <span>{p.name}</span>
                      <strong>{p.price}</strong>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card">
                <h3>Outcall Massage</h3>
                <p>Call for pricing. $100 surcharge for appointments after 8pm.</p>
              </section>

              <section className="card">
                <h3>Gift Cards</h3>
                <p>Gift cards may only be redeemed for dollar amount 2 years after purchase.</p>
                <a
                  className="btn btn--primary"
                  href={business.giftCards}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Purchase gift cards
                </a>
              </section>
            </div>

            <p className="cancellation-policy">
              We value your business and appreciate your cooperation with our cancellation policy.
              Please respect our scheduling by keeping appointments whenever possible and providing
              a minimum of 24 hours notice when canceling or rescheduling appointments, and 48 hours
              notice for any 2-hour appointments or out-call massages. We reserve the right to
              charge full price for the missed appointment. All massages must have credit card on
              file to hold appointment.
            </p>
          </section>
        </div>
      </div>
    </InteriorPage>
  );
}

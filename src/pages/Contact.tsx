import { ClockIcon, MapPinIcon, MessageIcon, PhoneIcon } from "../components/Icons.tsx";
import { InteriorPage } from "../components/InteriorPage.tsx";
import {
  business,
  formatTime,
  hours,
  mapsEmbedUrl,
  mapsUrl,
  smsHref,
  telHref,
} from "../data/business.ts";
import "./Contact.css";

export function Contact() {
  return (
    <InteriorPage
      heading="Contact"
      intro="Thank you for your interest in the services we offer at Franklin Massage Center. Please call us today to schedule your appointment!"
      sidebar={false}
    >
      <div className="contact-grid">
        <section className="card contact-card" aria-labelledby="contact-phone">
          <h2 id="contact-phone">
            <PhoneIcon /> Phone
          </h2>
          <p className="contact-card__big">
            <a href={telHref}>{business.phone.display}</a>
          </p>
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
          <p className="contact-card__note">
            <strong>* Note:</strong> credit card required to hold all appointments
          </p>
        </section>

        <section className="card contact-card" aria-labelledby="contact-address">
          <h2 id="contact-address">
            <MapPinIcon /> Address
          </h2>
          <address>
            {business.name}
            <br />
            {business.address.street}
            <br />
            {business.address.city}, {business.address.region} {business.address.postalCode}
          </address>
          <a className="text-link" href={mapsUrl}>
            View Larger Map &rarr;
          </a>
        </section>

        <section className="card contact-card" aria-labelledby="contact-hours">
          <h2 id="contact-hours">
            <ClockIcon /> Hours
          </h2>
          <table className="contact-hours">
            <tbody>
              {hours.map((h) => (
                <tr key={h.day}>
                  <th scope="row">{h.day}</th>
                  <td>
                    {formatTime(h.opens)} &ndash; {formatTime(h.closes)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <div className="contact-map">
        <iframe
          title="Map of Franklin Massage Center"
          loading="lazy"
          src={mapsEmbedUrl}
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="contact-notes">
        <section className="card">
          <h2>New clients</h2>
          <p>
            When coming in for a massage, please fill out and bring in{" "}
            <a href={business.intakeForm}>this form</a> so that we can ensure the best use of your
            time while you are with us.
          </p>
        </section>
        <section className="card">
          <h2>On-site massage</h2>
          <p>Please contact us if your business is interested in on-site Massage Therapy!</p>
        </section>
      </div>
    </InteriorPage>
  );
}

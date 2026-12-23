import { InteriorPage } from "../components/InteriorPage.tsx";
import "./Contact.css";

const MAP_QUERY =
  "ie=UTF8&q=franklin+massage+center&fb=1&gl=us&hq=franklin+massage+center&cid=0,0,2841983225007795773&t=h&ll=35.960397,-86.817849&spn=0.007382,0.00912&z=16&iwloc=A";

const hours = [
  ["Monday", "10:00am", "6:00pm"],
  ["Tuesday", "9:00am", "5:00pm"],
  ["Wednesday", "9:00am", "4:00pm"],
  ["Thursday", "9:00am", "8:00pm"],
  ["Friday", "9:00am", "5:00pm"],
  ["Saturday", "10:00am", "4:00pm"],
  ["Sunday", "10:00am", "4:00pm"],
] as const;

const Spacer = () => (
  <p>
    <br className="spacer_" />
  </p>
);

export function Contact() {
  return (
    <InteriorPage heading="Contact" postId={12}>
      <h4>
        Thank you for your interest in the services we offer at Franklin Massage Center. Please call
        us today to schedule your appointment!
      </h4>
      <Spacer />
      <p>
        <strong>Address:</strong>
      </p>
      <p>
        Franklin Massage Center
        <br />
        7105 Crossroads Blvd., Ste. 106
        <br />
        Brentwood, TN 37027
      </p>
      <Spacer />
      <p>
        <strong>Hours:</strong>
      </p>
      <ul>
        {hours.map(([day, open, close]) => (
          <li key={day}>{`${day}: ${open} \u2014 ${close}`}</li>
        ))}
      </ul>
      <Spacer />
      <p title="Credit card required to hold all appointments">
        <strong>Phone: </strong>(615) 964-0422
      </p>
      <Spacer />
      <p>
        <iframe
          className="contact-map"
          title="Map of Franklin Massage Center"
          loading="lazy"
          width="550"
          height="425"
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          src={`https://maps.google.com/maps?${MAP_QUERY}&output=embed`}
        />
        <br />
        <small>
          <a
            href={`https://maps.google.com/maps?${MAP_QUERY}&source=embed`}
            style={{ color: "#0000FF", textAlign: "left" }}
          >
            View Larger Map
          </a>
        </small>
      </p>
      <Spacer />
      <p>Please contact us if your business is interested in on-site Massage Therapy!</p>
      <Spacer />
      <p>
        When coming in for a massage, please fill out and bring in{" "}
        <a href="/wp-content/uploads/massage-intake.pdf">this form</a> so that we can ensure the
        best use of your time while you are with us.
      </p>
      <Spacer />
      <p>
        <strong>* Note: </strong> credit card required to hold all appointments
      </p>
    </InteriorPage>
  );
}

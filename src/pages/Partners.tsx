import { InteriorPage } from "../components/InteriorPage.tsx";
import "./Partners.css";

const partners = [
  {
    name: "Fleet Feet Sports",
    url: "https://www.fleetfeet.com/s/nashville/",
    logo: "fleetfeet.jpg",
  },
  {
    name: "Let It Shine Gymnastics",
    url: "https://www.lisgym.com/",
    logo: "letitshine.png",
    logoBackground: "#337071",
  },
  {
    name: "Nashville Physical Therapy & Performance",
    url: "https://www.nashvillephysicaltherapy.com/",
    logo: "npt.jpg",
  },
  {
    name: "Berry Hill Chiropractic & Wellness",
    url: "https://www.berryhillchiropractic.com/",
    logo: "berryhill.PNG",
  },
  {
    name: "Affinity Acupuncture",
    url: "https://www.affinityacupuncture.com",
    logo: "affinity.JPG",
  },
];

export function Partners() {
  return (
    <InteriorPage
      heading="Partners"
      intro="We are truly blessed to work so closely with some of the best businesses in our area! Whether you are looking for a new body, a new hair-do, or just a new pair of shoes, these are the places to go!"
    >
      <ul className="partners">
        {partners.map((partner) => (
          <li key={partner.name} className="card partner">
            <div className="partner__logo" style={{ backgroundColor: partner.logoBackground }}>
              <img src={`/images/${partner.logo}`} alt="" loading="lazy" />
            </div>
            <a target="_blank" rel="noopener noreferrer" href={partner.url}>
              {partner.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </InteriorPage>
  );
}

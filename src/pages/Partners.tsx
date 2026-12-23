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
    <InteriorPage heading="Partners" postId={161}>
      <p className="partners-intro">
        We are truly blessed to work so closely with some of the best businesses in our area!
        Whether you are looking for a new body, a new hair-do, or just a new pair of shoes, these
        are the places to go!
      </p>
      {partners.map((partner) => (
        <div key={partner.name} className="partner">
          <div
            className="partnerLogo"
            style={{
              backgroundImage: `url(/images/${partner.logo})`,
              backgroundColor: partner.logoBackground,
            }}
          />
          <div className="partnerLink">
            <a target="_blank" rel="noopener noreferrer" href={partner.url}>
              {partner.name}
            </a>
          </div>
        </div>
      ))}
    </InteriorPage>
  );
}

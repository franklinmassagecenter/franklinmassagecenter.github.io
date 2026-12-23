import { ProvenResults } from "../components/ProvenResults.tsx";
import "./Home.css";

const awards = [
  "bestof2017.JPG",
  "bestof2020.JPG",
  "sizzle2021.JPG",
  "bestof2022.JPG",
  "sizzle2022.JPG",
];

export function Home() {
  return (
    <>
      <div id="homeHead" />

      <div id="homeLeft">
        <h2>Greetings!</h2>

        <div className="post" id="post-7">
          <div className="intro">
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
              Click on <b>Services &amp; Pricing</b> to see which type of massage will best suit
              your needs, then call or text to schedule your appointment today!
            </p>
          </div>
        </div>
        <a id="mak" href="/services">
          Services &amp; Pricing
        </a>
      </div>

      <div id="homeRight">
        <ProvenResults />
      </div>

      <div id="awards">
        {awards.map((file) => (
          <img key={file} src={`/images/${file}`} alt="" />
        ))}
      </div>
    </>
  );
}

import { Accordion } from "../components/Accordion.tsx";
import { InteriorPage } from "../components/InteriorPage.tsx";
import { sortForDisplay, therapists } from "../data/therapists.ts";
import "./MeetYourTherapist.css";

export function MeetYourTherapist() {
  const items = sortForDisplay(therapists).map((therapist) => ({
    key: therapist.name,
    header: therapist.name.toUpperCase(),
    content: (
      <>
        {therapist.bio.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        <p>
          <b>Therapies: </b>
          {[...therapist.therapies].sort().join(", ")}
        </p>
      </>
    ),
  }));

  return (
    <InteriorPage heading="Meet Your Therapist" postId={138}>
      <Accordion id="therapists" items={items} collapsible />
    </InteriorPage>
  );
}

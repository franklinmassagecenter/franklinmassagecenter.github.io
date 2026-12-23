import { ChevronIcon } from "../components/Icons.tsx";
import { InteriorPage } from "../components/InteriorPage.tsx";
import { sortForDisplay, therapists } from "../data/therapists.ts";
import { serviceLinks } from "../data/services.tsx";
import "./MeetYourTherapist.css";

export function MeetYourTherapist() {
  return (
    <InteriorPage
      heading="Meet Your Therapist"
      intro="Our Licensed Massage Therapists each specialize in a different combination of modalities. Tap a name to read more."
    >
      <div className="therapists">
        {sortForDisplay(therapists).map((therapist, index) => (
          <details key={therapist.name} className="card therapist" open={index === 0}>
            <summary>
              <span>{therapist.name}</span>
              <ChevronIcon />
            </summary>
            <div className="therapist__body prose">
              {therapist.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <ul className="term-list term-list--links" aria-label="Therapies">
                {[...therapist.therapies].sort().map((t) => {
                  const href = serviceLinks.get(t);
                  return <li key={t}>{href ? <a href={href}>{t}</a> : t}</li>;
                })}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </InteriorPage>
  );
}

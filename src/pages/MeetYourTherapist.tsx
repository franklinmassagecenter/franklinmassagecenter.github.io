import { useEffect } from "react";
import { ChevronIcon } from "../components/Icons.tsx";
import { InteriorPage } from "../components/InteriorPage.tsx";
import { sortForDisplay, therapistId, therapists } from "../data/therapists.ts";
import { serviceLinks } from "../data/services.tsx";
import "./MeetYourTherapist.css";

/** Opens and scrolls to the bio named in the URL hash, e.g. #robin-barbee. */
function openBioFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!(target instanceof HTMLDetailsElement)) return;
  target.open = true;
  target.scrollIntoView();
}

export function MeetYourTherapist() {
  useEffect(() => {
    openBioFromHash();
    window.addEventListener("hashchange", openBioFromHash);
    return () => window.removeEventListener("hashchange", openBioFromHash);
  }, []);

  return (
    <InteriorPage
      heading="Meet Your Therapist"
      intro="Our Licensed Massage Therapists each specialize in a different combination of modalities. Tap a name to read more."
    >
      <div className="therapists">
        {sortForDisplay(therapists).map((therapist, index) => (
          <details
            key={therapist.name}
            id={therapistId(therapist.name)}
            name="therapist"
            onToggle={(e) => {
              // Collapsing a longer bio above this one can push it off screen.
              const el = e.currentTarget;
              const headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
              if (el.open && el.getBoundingClientRect().top < headerHeight) el.scrollIntoView();
            }}
            className="card therapist"
            open={index === 0}
          >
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

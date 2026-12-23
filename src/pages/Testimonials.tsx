import { InteriorPage } from "../components/InteriorPage.tsx";
import { interleave, testimonialGroups } from "../data/testimonials.ts";
import "./Testimonials.css";

export function Testimonials() {
  return (
    <InteriorPage heading="Testimonials" sidebar={false}>
      <div className="testimonials">
        {interleave(testimonialGroups).map((t) => (
          <figure key={`${t.author}: ${t.text}`} className="card testimonial">
            <blockquote>
              <p>{t.text}</p>
            </blockquote>
            <figcaption>
              <span className="testimonial__author">{t.author}</span>
              {t.authorTitle && <span>{t.authorTitle}</span>}
              {t.authorLink && (
                <a target="_blank" rel="noopener noreferrer" href={t.authorLink.link}>
                  {t.authorLink.text}
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </InteriorPage>
  );
}

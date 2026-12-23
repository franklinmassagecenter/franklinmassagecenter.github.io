import { InteriorPage } from "../components/InteriorPage.tsx";
import { interleave, testimonialGroups } from "../data/testimonials.ts";
import "./Testimonials.css";

export function Testimonials() {
  return (
    <InteriorPage heading="Testimonials" postId={11}>
      <div id="testimonials">
        {interleave(testimonialGroups).map((t) => (
          <div key={`${t.author}: ${t.text}`} className="testimonial">
            <div className="testimonial-text">{t.text}</div>
            <div className="testimonial-author">{`- ${t.author}`}</div>
            {t.authorTitle && <div className="testimonial-author">{t.authorTitle}</div>}
            {t.authorLink && (
              <div className="testimonial-author">
                <a target="_blank" rel="noopener noreferrer" href={t.authorLink.link}>
                  {t.authorLink.text}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </InteriorPage>
  );
}

import { InteriorPage } from "../components/InteriorPage.tsx";

export function WhyMassageTherapy() {
  return (
    <InteriorPage
      heading="Why Massage Therapy"
      intro="It’s preventative care for your one-and-only body."
    >
      <div className="prose">
        <p>
          Our approach is designed to treat the <em>cause</em> of your issues, not the symptoms, and
          when you receive massage therapy on a regular basis, you will function, feel, and even
          perform better. We seek the root issues that result in your painful symptoms, targeting
          the related trigger points or muscles groups that tend to set off discomfort.
        </p>
        <p>
          When received regularly, massage therapy has been proven to effectively reduce pain
          associated with common diseases and health conditions that lead to dependence on
          medication or even surgery. Medications can have seriously damaging toxic effects on our
          bodies, masking symptoms but rarely curing them.
        </p>
        <p>
          Massage Therapy offers a way to assist the body’s natural inclination toward self-healing.
          When combined with healthy diet, proper hydration, exercise, and good rest, regular
          Massage Therapy treatments help you avoid unnecessary visits to the doctor. If you are
          physically active, it’s even more important to have regularly scheduled bodywork to
          maintain bodily well-being.
        </p>
        <p>
          <a className="btn btn--secondary" href="/services-massage">
            Learn about our Therapeutic Modalities
          </a>
        </p>
      </div>
    </InteriorPage>
  );
}

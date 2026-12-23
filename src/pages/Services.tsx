import type { ReactNode } from "react";
import { InteriorPage } from "../components/InteriorPage.tsx";
import { business, packages, prices } from "../data/business.ts";
import { THERAPIES, therapistNamesFor, type TherapyKey } from "../data/therapists.ts";
import "./Services.css";

interface Service {
  /** Also used as the element id of the service card, e.g. `#Deep`. */
  therapy: TherapyKey;
  title: string;
  body: ReactNode;
  /** Hidden services were commented out on the old site; flip this to show them again. */
  hidden?: boolean;
}

const services: Service[] = [
  {
    therapy: "Deep",
    title: "Deep Tissue",
    body: (
      <>
        <p>
          This type of treatment can encompass many different modalities such as Trigger Point or
          Neuromuscular Therapy, Myofascial Release, and stretching with the goal of alleviating
          specific pain, discomfort, or stiffness in the muscles and fascia.
        </p>
        <p>
          While the pressure is firmer and deeper, it is always kept within the client&apos;s
          manageable limits through thorough communication. Clients can expect to feel the therapist
          using her thumbs, knuckles, forearms, and elbows in order to address the unique
          therapeutic needs in each individual session.
        </p>
      </>
    ),
  },
  {
    therapy: "Sports",
    title: "Sports",
    body: (
      <>
        <p>
          This form of massage is simply geared toward treating active individuals, using selected
          modalities, techniques and advanced knowledge of anatomical function in order to tailor
          the session to their specific conditions and goals.
        </p>
        <p>
          Sports Massage aids in pain reduction and tension relief from intense activity and can
          shorten recovery time and enhance performance.
        </p>
      </>
    ),
  },
  {
    therapy: "Swedish",
    title: "Swedish",
    body: (
      <>
        <p>
          A traditional form of massage, this modality uses moderate pressure with long, fluid
          strokes to encourage therapeutic relaxation.
        </p>
        <p>
          By stimulating the calming and soothing mechanisms of the nervous system, Swedish Massage
          promotes a restorative state in which the body may truly repair and heal from the effects
          of anxiety, stress, and even depression.
        </p>
      </>
    ),
  },
  {
    therapy: "Cupping",
    title: "Cupping Therapy",
    body: (
      <>
        <p>
          As seen on famous Olympic swimmer, Michael Phelps, Cupping Therapy combines ancient
          methods from Traditional Chinese Medicine with the innovative approaches of western
          science.
        </p>
        <p>
          The therapist uses plastic cups and an air piston to create “negative pressure,” or
          suction, to bring pain relief and greater range of motion. Cups are used to break up
          adhesions in and to lift the layers of tissue, which stimulates the body&apos;s natural
          healing systems and helps rehydrate congested areas.
        </p>
        <p>
          Cupping can be incorporated into a 60 or 90 minute massage session. Please note: cupping
          can leave dark circular marks on the skin that typically last for five to seven days.
        </p>
      </>
    ),
  },
  {
    therapy: "Ashiatsu",
    title: "Ashiatsu",
    body: (
      <>
        <p>
          This barefoot massage allows the therapist to access her full body weight in order to
          provide a deep, full body therapy using the feet to give broad consistent pressure. In
          Japanese, “ashi” means foot and “atsu” means pressure.
        </p>
        <p>
          Combining elements of Traditional Chinese Medicine, Myofascial Release, and trigger point
          work, this form of bodywork can address the needs of many different bodies in a uniquely
          distinctive way.
        </p>
      </>
    ),
  },
  {
    therapy: "Graston",
    title: "Graston Technique",
    body: (
      <>
        <p>
          This is a modern western modality focused on breaking up adhesions and initiating the
          body&apos;s inflammation process in order to invite the body&apos;s natural healing
          response.
        </p>
        <p>
          While not directly connected, this technique is very similar to the ancient Traditional
          Chinese Medicine practice known as “Gua Sha” which draws toxins and excess heat to be
          released at the surface of the body. Graston Technique incorporates the use of
          instrument-assisted soft tissue mobilization to speed up recovery after injury.
        </p>
        <p>
          * Graston Technique can be done alone in a 30 minute session or be incorporated into a 60
          or 90 minute massage session.
        </p>
      </>
    ),
  },
  {
    therapy: "Lymphatic",
    title: "Lymphatic Drainage",
    body: (
      <>
        <p>
          Targeting the Lymphatic System—which supports our body&apos;s immune function—Lymphatic
          Drainage Massage uses gentle pressure and a specific sequence to encourage better function
          in filtering foreign contaminants.
        </p>
        <p>
          Unlike the blood which gets pumped through the body by the contractions of the heart, the
          lymph fluid does not have a pump, and thus flows more easily when stimulated by body
          movement and LDM.
        </p>
        <p>
          Clients who are recovering from surgery, or suffer with allergies, edema (swelling), and
          auto-immune diseases can benefit greatly from this modality.
        </p>
      </>
    ),
  },
  {
    therapy: "Prenatal",
    title: "Prenatal Massage",
    body: (
      <>
        <p>
          This form of non-invasive bodywork is designed for the sole purpose of alleviating the
          mental and physical stress and fatigue of expectant mothers.
        </p>
        <p>
          Our certified prenatal therapists have been highly trained to address the specific demands
          of the ever-changing pregnant womans body and are dedicated to providing a comfortable and
          soothing environment in which restoration and relaxation can be achieved.
        </p>
        <p>
          * Clients <b>MUST</b> be 13 weeks along.
        </p>
      </>
    ),
  },
  {
    therapy: "TMJ",
    title: "TMJ",
    body: (
      <>
        <p>
          The temporomandibular joint, often referred to as TMJ, is the joint that connects your
          mandible (lower jaw) to your skull. Temporomandibular joint disorder (TMJD) can be
          extremely painful, cause headaches and neck pain.
        </p>
        <p>
          Incorporating TMJ massage into a session can help loosen the muscles around the joint to
          help relieve pain and tension. This can sometimes include intra-oral massage to help
          release the masseter, one of the major muscles that can contribute to TMJD.
        </p>
        <p>
          (Licensed Massage Therapist will wear gloves and a form must be signed giving LMT
          permission to do intra-oral massage)
        </p>
      </>
    ),
  },
  {
    therapy: "Reiki",
    title: "Reiki",
    hidden: true,
    body: (
      <>
        <p>
          Reiki is a Japanese form of energy healing that is a hands on way for a practitioner to
          promote inner and physical well being in a client. When the 7 chakras of the body (Crown,
          Brow, Throat, Heart, Solarplexus, Sacral and Root) are working optimally, the benefits can
          be felt physically and mentally.
        </p>
        <p>
          Reiki can be used to help with depression, anxiety, nausea and physical pain. A typical
          session can last from 30-90 minutes, and is a very still and relaxing experience. The
          practitioner will lay their palms on the body and using Universal energy can channel inter
          healing to the areas of the body in need.
        </p>
      </>
    ),
  },
  {
    therapy: "Neuromuscular",
    title: "Neuromuscular Therapy",
    body: (
      <>
        <p>
          Neuromuscular therapy is a specialized form of deep tissue work that treats a specific
          manifestation of muscular dysfunction, known as trigger points with manual pressure,
          followed by lengthening.
        </p>
        <p>
          It is designed to return the body to a state of ease and balance by eliminating the uneven
          pulls of the skeleton caused by contracted muscles and constricted fascia. NMT aids in the
          functional ability of the body by reducing self-perpetuating stress factors, such as
          contractions, spasms and tensions in the soft tissue components of the body.
        </p>
        <p>
          The therapist uses slow pressure with thumbs, elbows or a tool to apply pressure along the
          length of a muscle. This recalibrates the nerve receptors that determine muscle length,
          allowing contracted muscles to relax.
        </p>
        <p>
          When receiving this work, you should feel a sort of &quot;sweet pain&quot; that reaches
          other areas of the body in which that particular trigger point affects. Eventually the
          &quot;sweet pain&quot; diminishes which means the muscle is on its way to lengthening and
          relaxing.
        </p>
      </>
    ),
  },
  {
    therapy: "Abdominal",
    title: "Abdominal Therapy",
    hidden: true,
    body: (
      <>
        <p>
          Mayan Abdominal Therapy is a profoundly effective blend of ancient and modern therapeutic
          modalities promoting balance physically and energetically. By supporting the body&apos;s
          natural healing capacity, it looks to resolve the cause of many reproductive and digestive
          diseases.
        </p>
        <p>
          There are several benefits to receiving abdominal massage. It improves digestion, relieves
          constipation, boots the immune system, improves posture, releases physical tension and
          emotional stress. It can also improve posture, help low back pain, alleviate PMS pain and
          help with fertility.
        </p>
      </>
    ),
  },
  {
    therapy: "Craniosacral",
    title: "Craniosacral Therapy",
    body: (
      <>
        <p>
          This modality uses light pressure to help move the cerebral spinal fluid (CSF) that is in
          and around our central nervous system. When cerebral spinal fluid becomes stagnate or
          blocked it can sometimes cause pain chronic or sudden onset, headaches, TMJ, and these are
          just a few issues that can occur when our cerebral spinal fluid is not moving as it
          should.
        </p>
        <p>
          Craniosacral Therapy helps bring balance back and can be thought of as a Swedish Massage
          for your central nervous system. The affects of Craniosacral Therapy can take up to 48
          hours to take full effect and can last for up to 2 weeks.
        </p>
      </>
    ),
  },
  {
    therapy: "Myofascial",
    title: "Myofascial Release Therapy",
    body: (
      <>
        <p>
          Myofascial release focuses on releasing the fascia that holds the muscle. Fascia is known
          to create adhesions which restricts the range of motion and blood flow within the muscle.
          This is usually caused by holding chronic stress,trauma, an inflammatory responses
          (injury), and/or surgical procedures.
        </p>
        <p>
          A Myofascial Release Treatment session is performed directly on the skin without or with a
          minimum amount of oils and creams. This allows the therapist to accurately detect fascial
          restrictions and apply the appropriate amount of sustained pressure to release the fascia.
        </p>
        <p>
          The therapist will use a slow steady pressure and use stretching holding techniques to
          eliminate pain and restore the motion.
        </p>
        <p>* This technique is intended for focusing on problem areas.</p>
      </>
    ),
  },
  {
    therapy: "Acupressure",
    title: "Acupressure Therapy",
    body: (
      <>
        <p>
          Traditional Chinese Medicine describes the body to have &quot;Qi&quot;/&quot;Chi&quot; or
          &quot;Life Force&quot;. When this flow of energy is blocked due to emotional, mental, or
          physical stressors, we can experience discomfort or disregulation within the body.
        </p>
        <p>
          This form of massage encompasses still works along specific points on the body where
          energy meridians run to help release tension and encourage the normal flow of energy back
          into the system. Acupressure can be done on its own or incorporated into other modalities.
        </p>
      </>
    ),
  },
  {
    therapy: "Buccal",
    title: "Buccal Therapy",
    hidden: true,
    body: (
      <>
        <p>
          Buccal massage is a specialized, results-driven facial therapy that works both inside and
          outside the mouth to release deep tension in the facial muscles. Often called an
          &quot;inner sculpting&quot; technique, it targets areas that traditional facials
          can&apos;t reach—helping to lift, tone, and naturally contour the face.
        </p>
        <p>
          Beyond its aesthetic benefits, buccal massage is incredibly therapeutic. It can relieve
          jaw tension, ease TMJ discomfort, improve circulation, and support lymphatic drainage for
          a healthier, more radiant complexion. Clients often leave feeling not only visibly
          refreshed, but deeply relaxed, as stored stress in the face and jaw gently melts away.
        </p>
        <p>
          This treatment is where clinical precision meets luxury&mdash;delivering both beauty and
          true relief in one transformative experience.
        </p>
        <p>* Buccal Therapy has special pricing:</p>
        <ul>
          <li>75 minute service: $180</li>
          <li>90 minute service: $230</li>
        </ul>
      </>
    ),
  },
  {
    therapy: "KT",
    title: "KT Tape",
    hidden: true,
    body: (
      <>
        <p>
          Unlike generic athletic tape that compresses areas of focus, KT tape decompresses areas of
          pain or discomfort to encourage mobility and range of motion. Due to lifting the skin and
          fascial layers, circulation and lymphatic flow increases, decreasing any inflammation that
          may be restricting movement.
        </p>
        <p>
          KT tape is an incredible tool to help continue to promote a sense of openness after a
          massage to help hold the effects longer.
        </p>
        <p>
          * KT Tape can also be used within lymphatic sessions to continue promoting lymph flow.
        </p>
        <p>* $30 additional charge for KT Tape treatment.</p>
      </>
    ),
  },
  {
    therapy: "Scrape",
    title: "Scrape & Tape",
    hidden: true,
    body: (
      <>
        <p>
          Great for pre-event prep or post-event soreness, these sessions focus on one or two areas
          of importance. Graston is used to help open up the fascial and muscle layers to promote
          circulation before applying KT Tape.
        </p>
        <p>
          KT Tape pre-event helps to promote activation and mobility. KT Tape post-event helps to
          promote decompression of inflamed areas for recovery.
        </p>
        <p>* $95 for 30 min session.</p>
      </>
    ),
  },
  {
    therapy: "Reflexology",
    title: "Reflexology",
    hidden: true,
    body: (
      <p>
        Reflexology is a deeply relaxing therapy that focuses on the scalp, ears, hands, and feet to
        promote overall wellness. By applying gentle pressure to specific reflex zones and points,
        your therapist helps release tension, improve circulation, and restore balance throughout
        the entire body. This gentle, restorative treatment encourages the body&apos;s natural
        healing process and supports full-body relaxation from within.
      </p>
    ),
  },
];

const visibleServices = services
  .filter((s) => !s.hidden)
  .sort((a, b) => a.title.localeCompare(b.title));

export function Services() {
  return (
    <InteriorPage
      heading="Services"
      intro="We specialize in therapeutic massage. Each therapist offers a different combination of modalities, so check with our receptionist about availability for a specific treatment. Pick a service to read more, or jump to prices."
      sidebar={false}
    >
      <div className="services-layout">
        <nav className="services-layout__nav" aria-labelledby="services-nav-heading">
          <h2 id="services-nav-heading">On this page</h2>
          <ul className="term-list services-jump">
            {visibleServices.map((s) => (
              <li key={s.therapy}>
                <a href={`#${s.therapy}`}>{s.title}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--secondary services-prices-link" href="#prices">
            Prices &amp; packages
          </a>
        </nav>

        <div>
          <div className="services">
            {visibleServices.map((service) => (
              <article key={service.therapy} id={service.therapy} className="card service prose">
                <h2>{service.title}</h2>
                {service.body}
                <p className="service__therapists">
                  <b>Therapists: </b>
                  {therapistNamesFor(THERAPIES[service.therapy]).join(", ")}
                </p>
              </article>
            ))}
          </div>

          <section id="prices" className="pricing" aria-labelledby="prices-heading">
            <h2 id="prices-heading">Prices</h2>
            <ul className="price-list card">
              {prices.map((p) => (
                <li key={p.length}>
                  <span>{p.length} service</span>
                  <strong>{p.price}</strong>
                </li>
              ))}
            </ul>

            <div className="pricing__extras">
              <section className="card">
                <h3>Packages</h3>
                <p>Save $25 ($5 per massage) by purchasing a series package!</p>
                <ul className="pricing__packages">
                  {packages.map((p) => (
                    <li key={p.name}>
                      <span>{p.name}</span>
                      <strong>{p.price}</strong>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card">
                <h3>Outcall Massage</h3>
                <p>Call for pricing. $100 surcharge for appointments after 8pm.</p>
              </section>

              <section className="card">
                <h3>Gift Cards</h3>
                <p>Gift cards may only be redeemed for dollar amount 2 years after purchase.</p>
                <a
                  className="btn btn--primary"
                  href={business.giftCards}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Purchase gift cards
                </a>
              </section>
            </div>

            <p className="cancellation-policy">
              We value your business and appreciate your cooperation with our cancellation policy.
              Please respect our scheduling by keeping appointments whenever possible and providing
              a minimum of 24 hours notice when canceling or rescheduling appointments, and 48 hours
              notice for any 2-hour appointments or out-call massages. We reserve the right to
              charge full price for the missed appointment. All massages must have credit card on
              file to hold appointment.
            </p>
          </section>
        </div>
      </div>
    </InteriorPage>
  );
}

import { InteriorPage } from "../components/InteriorPage.tsx";
import { prices } from "../data/business.ts";

const modalities = [
  "Deep Tissue",
  "Sports",
  "Therapeutic Swedish Massage",
  "Cupping",
  "Lymphatic Drainage",
  "Prenatal",
  "Ashiatsu",
  "Graston",
  "Myofascial Release",
  "TMJ",
  "Craniosacral",
  "Neuromuscular",
  "Reiki",
];

export function Services() {
  return (
    <InteriorPage heading="Services">
      <div className="prose">
        <p>
          We specialize in Therapeutic Massage and offer the following modalities: Deep Tissue,
          Sports, Therapeutic Swedish Massage, Cupping, Lymphatic Drainage, Prenatal, Ashiatsu,
          Graston, Myofascial Release, TMJ, Craniosacral, Neuromuscular, and Reiki. Please note,
          each therapist specializes in combinations of different modalities, so please check with
          our receptionist about availability for specific treatment styles. Click below to read
          descriptions of each modality!
        </p>
        <ul className="term-list" aria-label="Modalities">
          {[...modalities].sort().map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p>
          <a className="btn btn--primary" href="/services-massage">
            Massage Therapy Services &amp; Pricing
          </a>
        </p>
        <h2>Prices</h2>
        <ul className="price-list card">
          {prices.map((p) => (
            <li key={p.length}>
              <span>{p.length}</span>
              <strong>{p.price}</strong>
            </li>
          ))}
        </ul>
      </div>
    </InteriorPage>
  );
}

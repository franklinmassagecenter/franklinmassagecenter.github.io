import { InteriorPage } from "../components/InteriorPage.tsx";

export function Services() {
  return (
    <InteriorPage heading="Services" postId={9}>
      <p>
        We specialize in Therapeutic Massage and offer the following modalities: Deep
        <br />
        Tissue, Sports, Therapeutic Swedish Massage, Cupping,
        <br />
        Lymphatic Drainage, Prenatal, Ashiatsu, Graston, Myofascial Release, TMJ, Craniosacral,
        <br />
        Neuromuscular, and Reiki. Please note, each therapist
        <br />
        specializes in combinations of different modalities, so please check with our
        <br />
        receptionist about availability for specific treatment styles. Click below to read
        <br />
        descriptions of each modality!
        <br />
        <br />
        <a href="/services-massage">Massage Therapy Services &amp; Pricing &raquo;</a>
      </p>
    </InteriorPage>
  );
}

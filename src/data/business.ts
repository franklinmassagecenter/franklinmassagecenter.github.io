export const business = {
  name: "Franklin Massage Center",
  tagline: "Specializing in Deep Tissue Sports Massage",
  phone: { display: "(615) 964-0422", e164: "+16159640422" },
  address: {
    street: "7105 Crossroads Blvd., Ste. 106",
    city: "Brentwood",
    region: "TN",
    postalCode: "37027",
  },
  facebook: "https://www.facebook.com/profile.php?id=100063680374590",
  giftCards: "https://squareup.com/gift/BH9Z59E7WRG0T/order",
  intakeForm: "/wp-content/uploads/massage-intake.pdf",
  mapsQuery:
    "ie=UTF8&q=franklin+massage+center&fb=1&gl=us&hq=franklin+massage+center&cid=0,0,2841983225007795773&t=h&ll=35.960397,-86.817849&spn=0.007382,0.00912&z=16&iwloc=A",
} as const;

export const telHref = `tel:${business.phone.e164}`;
export const smsHref = `sms:${business.phone.e164}`;
export const mapsUrl = `https://maps.google.com/maps?${business.mapsQuery}&source=embed`;
export const mapsEmbedUrl = `https://maps.google.com/maps?${business.mapsQuery}&output=embed`;

/** Opening hours in 24-hour `HH:MM`, as schema.org expects. */
export const hours = [
  { day: "Monday", opens: "10:00", closes: "18:00" },
  { day: "Tuesday", opens: "09:00", closes: "17:00" },
  { day: "Wednesday", opens: "09:00", closes: "16:00" },
  { day: "Thursday", opens: "09:00", closes: "20:00" },
  { day: "Friday", opens: "09:00", closes: "17:00" },
  { day: "Saturday", opens: "10:00", closes: "16:00" },
  { day: "Sunday", opens: "10:00", closes: "16:00" },
] as const;

/** Formats `HH:MM` as e.g. "9am" or "5:30pm". */
export function formatTime(time: string): string {
  const [h = 0, m = 0] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 || 12;
  return m ? `${hour12}:${String(m).padStart(2, "0")}${suffix}` : `${hour12}${suffix}`;
}

export const prices = [
  { length: "30 minute", price: "$70" },
  { length: "45 minute", price: "$105" },
  { length: "60 minute", price: "$135" },
  { length: "75 minute", price: "$155" },
  { length: "90 minute", price: "$195" },
  { length: "2 hour", price: "$270" },
] as const;

export const packages = [
  { name: "5 - 60 min massages", price: "$650" },
  { name: "5 - 90 min massages", price: "$950" },
  { name: "5 - 2 hour massages", price: "$1,325" },
] as const;

export function structuredData(siteUrl: string, logoUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: business.name,
    url: siteUrl,
    logo: logoUrl,
    image: logoUrl,
    telephone: business.phone.e164,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "US",
    },
    openingHoursSpecification: hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [business.facebook],
  };
}

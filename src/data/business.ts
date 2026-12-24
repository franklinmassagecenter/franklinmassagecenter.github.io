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

const rates = [
  { length: "30 minute", dollars: 70, packaged: false },
  { length: "45 minute", dollars: 105, packaged: false },
  { length: "60 minute", dollars: 135, packaged: true },
  { length: "75 minute", dollars: 155, packaged: false },
  { length: "90 minute", dollars: 195, packaged: true },
  { length: "2 hour", dollars: 270, packaged: true },
] as const;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const wholeUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatUsd(dollars: number): string {
  return (Number.isInteger(dollars) ? wholeUsd : usd).format(dollars);
}

const packageSize = 5;
const packageDiscount = 25;

export const packageSavings = {
  packageSize,
  discount: formatUsd(packageDiscount),
  perMassage: formatUsd(packageDiscount / packageSize),
};

export const prices = rates.map(({ length, dollars }) => ({ length, price: formatUsd(dollars) }));

export const packages = rates
  .filter((rate) => rate.packaged)
  .map((rate) => ({
    name: `${packageSize} - ${rate.length} massages`,
    price: formatUsd(packageSize * rate.dollars - packageDiscount),
  }));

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

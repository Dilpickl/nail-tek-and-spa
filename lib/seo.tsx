import { business, hours, serviceCategories, socials } from "@/lib/config/salonData";

const DAY_URL = "https://schema.org/";

/** Lowest listed price in a service category (skips "price at visit" services). */
export function categoryFromPrice(categoryId: string): number {
  const services = serviceCategories.find((c) => c.id === categoryId)?.services ?? [];
  return Math.min(...services.filter((s) => !s.pricingTbd).map((s) => s.price));
}

const openDays = hours.filter((h) => h.open);
const openDaily = openDays.length === 7;
const { address } = business;
const fullAddress = `${address.line1}, ${address.city}, ${address.state} ${address.zip}`;

/** Short selling points reused in meta descriptions. */
export const seoFacts = {
  pediFrom: categoryFromPrice("pedicures"),
  maniFrom: categoryFromPrice("manicures"),
  waxFrom: categoryFromPrice("waxing"),
  openLine: openDaily ? "Open 7 days" : `Open ${openDays.length} days a week`,
};

/** Customer questions — rendered on /services and emitted as FAQPage schema. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "Do you take walk-ins?",
    a: `Yes, walk-ins are always welcome at ${business.name}. To skip the wait, book online or call ${business.phone}.`,
  },
  {
    q: "What are your hours? Are you open on Sundays?",
    a: `${hours.map((h) => `${h.day} ${h.hours}`).join(", ")}.`,
  },
  {
    q: "How much is a manicure or pedicure?",
    a: `Manicures start at $${seoFacts.maniFrom} and pedicures at $${seoFacts.pediFrom}. Gel, acrylic and dip enhancements are listed as starting prices on our services page, and the final amount is confirmed in person.`,
  },
  {
    q: "Can you copy nail art from a photo?",
    a: "Yes. Bring any inspiration photo and our technicians will recreate it or design something custom for you. Nail art is priced by complexity at your visit.",
  },
  {
    q: "Where are you located?",
    a: `${business.name} is at ${fullAddress}, near Randall Road.`,
  },
  {
    q: "Do you sell gift cards?",
    a: business.giftCardsAvailable
      ? "Yes, gift cards are available at the salon."
      : "Not at the moment.",
  },
];

/** NailSalon (LocalBusiness) structured data for every public page. */
export function salonJsonLd() {
  const url = business.url;
  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${url}/#salon`,
    name: business.name,
    url,
    description: business.shortDescription,
    telephone: business.phoneRaw,
    email: business.email,
    image: [`${url}/images/team.jpg`, `${url}/gallery/nail-28.png`],
    logo: `${url}/icons/icon-512.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.line1,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    hasMap: business.googleMapsUrl,
    areaServed: ["Algonquin", "Lake in the Hills", "Crystal Lake", "Carpentersville", "Huntley", "Cary"].map(
      (name) => ({ "@type": "City", name: `${name}, IL` })
    ),
    openingHoursSpecification: openDays.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `${DAY_URL}${h.day}`,
      opens: h.open,
      closes: h.close,
    })),
    sameAs: [socials.facebook, socials.instagram],
    potentialAction: {
      "@type": "ReserveAction",
      target: `${url}/book`,
      name: "Book an appointment",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nail salon services",
      itemListElement: serviceCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.name,
        itemListElement: category.services
          .filter((s) => !s.pricingTbd)
          .map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.description },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              ...(s.priceFrom ? { minPrice: s.price } : { price: s.price }),
            },
          })),
      })),
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Renders schema.org JSON-LD; escapes "<" so text can't close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

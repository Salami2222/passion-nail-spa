import { BUSINESS, SITE_URL, SPECIAL_HOURS, WEEK } from "@/data/business"
import { getSet } from "@/data/portfolio"
import { SERVICES } from "@/data/services"

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

/** Tells Google the salon's name, address, phone, hours and services. Only facts from /data. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${SITE_URL}/#salon`,
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: BUSINESS.phoneE164,
    image: ["01", "02", "04"].map((id) => `${SITE_URL}${getSet(id).image}-414.webp`),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: "US",
    },
    hasMap: BUSINESS.directions,
    sameAs: [BUSINESS.facebook],
    openingHoursSpecification: WEEK.flatMap((hours, day) =>
      hours
        ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[day], opens: hours.open, closes: hours.close }]
        : [],
    ),
    ...(Object.keys(SPECIAL_HOURS).length > 0 && {
      specialOpeningHoursSpecification: Object.entries(SPECIAL_HOURS).map(([date, hours]) => ({
        "@type": "OpeningHoursSpecification",
        validFrom: date,
        validThrough: date,
        opens: hours?.open ?? "00:00",
        closes: hours?.close ?? "00:00",
      })),
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: service.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.name },
        })),
      })),
    },
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

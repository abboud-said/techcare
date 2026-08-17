import { company } from "@/data/company";

/**
 * JSON-LD structured data (schema.org).
 *
 * This is how Google learns that TechCare is a physical repair shop in
 * Stockholm with these opening hours, this phone number and this address.
 * It powers rich results and feeds Google's local/map listings.
 */
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${company.siteUrl}/#business`,
    name: company.name,
    legalName: company.legalName,
    description:
      "Reparation av iPhone, iPad, MacBook, Samsung och datorer i Stockholm. Skärmbyte, batteribyte och laddport till fasta priser.",
    url: company.siteUrl,
    image: `${company.siteUrl}/logo.png`,
    logo: `${company.siteUrl}/logo.png`,
    telephone: "+46760636163",
    email: company.email,
    priceRange: "$$",
    currenciesAccepted: "SEK",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: company.city,
      addressCountry: "SE",
    },
    areaServed: {
      "@type": "City",
      name: "Stockholm",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "11:00",
        closes: "15:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

import { SITE_URL } from "@/lib/site";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/data/social";

export function StructuredData() {
  const profileLinks = SOCIAL_LINKS.filter((social) => social.label !== "WhatsApp").map(
    (social) => social.href
  );

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "Suman",
        url: SITE_URL,
        description:
          "Strategic solutions, building careers, creating brands. Business consulting, career strategy, resume writing, brand and web design.",
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          postalCode: "751030",
          addressCountry: "IN",
        },
        sameAs: profileLinks,
        founder: {
          "@type": "Person",
          name: "Suman Chatterjee",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Suman",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Safe: `data` is built entirely from our own static config, no user
      // input, but escape "<" anyway so a stray "</script>" can't break out.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

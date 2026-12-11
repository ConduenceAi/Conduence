import {
  absoluteUrl,
  contactEmail,
  entityProfiles,
  siteAlternateNames,
  siteDescription,
  siteDisambiguation,
  siteName,
  siteUrl,
} from "@/lib/site";

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

/** Renders one JSON-LD script. `<` is escaped so text can never close the tag. */
export function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Organization + WebSite, on every page. Page-specific schema lives with each page. */
export function JsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId,
            name: siteName,
            alternateName: siteAlternateNames,
            disambiguatingDescription: siteDisambiguation,
            url: siteUrl,
            // 720x720 brand mark (Google's logo guideline needs >= 112x112).
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl("/images/brand_logo.png"),
              width: 720,
              height: 720,
            },
            email: contactEmail,
            description: siteDescription,
            sameAs: entityProfiles.map((profile) => profile.href),
          },
          {
            "@type": "WebSite",
            "@id": websiteId,
            // Google reads name + alternateName here for the site name shown in results.
            name: siteName,
            alternateName: siteAlternateNames,
            url: siteUrl,
            description: siteDescription,
            inLanguage: "en",
            publisher: { "@id": organizationId },
          },
        ],
      }}
    />
  );
}

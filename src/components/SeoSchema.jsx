import { profile } from "../data/profile";

export function SeoSchema() {
  const sameAs = Object.values(profile.links).filter(Boolean);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    url: profile.siteUrl,
    image: `${profile.siteUrl.replace(/\/$/, "")}${profile.avatar}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Krishnagiri",
      addressRegion: "Tamil Nadu",
      postalCode: "635206",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "V.S.B College of Engineering Technical Campus, Coimbatore",
    },
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

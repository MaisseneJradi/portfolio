import { about, contact, education, identity, siteUrl, skillGroups } from "@/data/profile";

export const fullName = `${identity.firstName} ${identity.lastName}`;
export const siteTitle = `${fullName} — Data Science Engineer · AI & Computer Vision`;
export const siteDescription = `${identity.availability.en} ${identity.headline.en}.`;

/** schema.org Person, serialized safely for an inline <script>. */
export function personJsonLd(): string {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    url: siteUrl,
    email: `mailto:${contact.email}`,
    jobTitle: identity.headline.en,
    description: about.summary.en,
    address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
    alumniOf: education.map((item) => ({ "@type": "CollegeOrUniversity", name: item.school })),
    knowsAbout: skillGroups.flatMap((group) => group.items).slice(0, 40),
    sameAs: [contact.linkedin, contact.github].filter(Boolean),
    ...(identity.photo ? { image: new URL(identity.photo.src, siteUrl).toString() } : {}),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

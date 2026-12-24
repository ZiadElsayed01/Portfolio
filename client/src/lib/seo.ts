import { contactInfo } from "@/features/contact/data";

/** Public origin of the site, without a trailing slash. Empty when unknown. */
export const SITE_URL = ((import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "").replace(
  /\/+$/,
  "",
);

/** Crawlers and social cards need full URLs. */
export function absoluteUrl(path: string): string | undefined {
  if (/^https?:\/\//.test(path)) return path;
  return SITE_URL ? `${SITE_URL}${path}` : undefined;
}

export function personSchema() {
  const image = absoluteUrl("/og-image.jpg");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ziad El-Sayed",
    alternateName: "زياد السيد",
    jobTitle: "Frontend Developer",
    email: `mailto:${contactInfo.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: [contactInfo.github, contactInfo.linkedin],
    knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(image ? { image } : {}),
  };
}

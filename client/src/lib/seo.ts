import type { SiteSettings } from "@/lib/site/settings";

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

export function personSchema(site: SiteSettings) {
  const image = absoluteUrl("/og-image.jpg");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name.en || site.name.ar,
    alternateName: site.name.ar,
    jobTitle: site.role.en || site.role.ar,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: [site.github, site.linkedin].filter(Boolean),
    knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(image ? { image } : {}),
  };
}

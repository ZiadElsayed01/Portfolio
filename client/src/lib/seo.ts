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

/**
 * Tells Google Search Console the site is yours. The value is public: it is in every page.
 * VITE_GOOGLE_SITE_VERIFICATION replaces it, for a copy of the site owned by someone else.
 */
export const GOOGLE_SITE_VERIFICATION =
  (import.meta.env["VITE_GOOGLE_SITE_VERIFICATION"] as string | undefined)?.trim() ||
  "544WNnuxefHv3TOST2l0rSwDrw1SNH0cEaHIgwsL538";

/** The name Google shows above a result, instead of the bare domain. */
export function websiteSchema(site: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name.en || site.name.ar,
    alternateName: site.name.ar,
    inLanguage: ["en", "ar"],
    ...(SITE_URL ? { url: `${SITE_URL}/` } : {}),
  };
}

/** The trail Google shows in place of a result's raw address. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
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

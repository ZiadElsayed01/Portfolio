import { createFileRoute } from "@tanstack/react-router";

import { loadProjects } from "@/lib/api/content";
import { localizePath } from "@/lib/i18n/url";
import { SITE_URL } from "@/lib/seo";

const PAGES = ["/", "/about", "/experience", "/projects", "/skills", "/contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = SITE_URL || new URL(request.url).origin;
        const projects = await loadProjects();
        // Only real edit dates: crawlers stop trusting a lastmod that is not.
        const newest = projects
          .map((project) => project.updatedAt ?? "")
          .sort()
          .at(-1);
        const entries = [
          ...PAGES.map((path) => ({
            path,
            lastmod: path === "/projects" ? newest : undefined,
          })),
          ...projects.map((project) => ({
            path: `/projects/${encodeURIComponent(project.slug)}`,
            lastmod: project.updatedAt,
          })),
        ];

        // Each language is listed, and each entry names both.
        const urls = entries.flatMap(({ path, lastmod }) => {
          const modified = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
          const en = `${origin}${localizePath(path, "en")}`;
          const ar = `${origin}${localizePath(path, "ar")}`;
          const alternates = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="ar" href="${ar}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
          return [en, ar].map((url) => `  <url><loc>${url}</loc>${modified}${alternates}</url>`);
        });

        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
          {
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      },
    },
  },
});

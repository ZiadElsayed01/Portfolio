import { createFileRoute } from "@tanstack/react-router";

import { loadProjects } from "@/lib/api/content";
import { SITE_URL } from "@/lib/seo";

const PAGES = ["/", "/about", "/experience", "/projects", "/skills", "/contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = SITE_URL || new URL(request.url).origin;
        const projects = await loadProjects();
        const paths = [
          ...PAGES,
          ...projects.map((project) => `/projects/${encodeURIComponent(project.slug)}`),
        ];
        const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");

        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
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

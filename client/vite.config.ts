// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// On Vercel, canonical and social URLs use the production domain unless
// VITE_SITE_URL says otherwise.
const vercelDomain = process.env["VERCEL_PROJECT_PRODUCTION_URL"];
const siteUrlFromVercel = !process.env["VITE_SITE_URL"] && vercelDomain;

export default defineConfig({
  ...(siteUrlFromVercel
    ? {
        vite: {
          define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(`https://${vercelDomain}`) },
        },
      }
    : {}),
  nitro: {
    preset: "vercel",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

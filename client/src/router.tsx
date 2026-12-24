import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import type { Locale } from "./lib/i18n/dictionaries";
import { localeFromPath, localizePath, stripLocale } from "./lib/i18n/url";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  // The language of the address being viewed. The server makes one router per
  // request, and a change of language reloads the page, so it never changes.
  const getLocale = (): Locale => localeFromPath(router.history.location.pathname);

  const router = createRouter({
    routeTree,
    context: { queryClient, getLocale },
    rewrite: {
      input: ({ url }) => {
        url.pathname = stripLocale(url.pathname);
        return url;
      },
      output: ({ url }) => {
        url.pathname = localizePath(url.pathname, getLocale());
        return url;
      },
    },
    scrollRestoration: true,
    // Fetch the next page's data on hover or focus, and reuse it for a short while.
    defaultPreload: "intent",
    defaultStaleTime: 30_000,
    defaultPreloadStaleTime: 30_000,
  });

  return router;
};

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  ScriptOnce,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { loadSettings } from "@/lib/api/content";
import { I18nProvider, readLocale, useI18n } from "@/lib/i18n";
import { SiteProvider } from "@/lib/site";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { absoluteUrl } from "@/lib/seo";
import { ThemeProvider, themeBootstrapScript } from "@/lib/theme";
import { Navbar } from "@/features/layout/components/navbar";
import { Footer } from "@/features/layout/components/footer";

const primaryAction =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90";

function NotFoundComponent() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-xl font-semibold text-foreground">{t("error.notFound")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("error.notFoundHint")}</p>
        <div className="mt-6">
          <Link to="/" className={primaryAction}>
            {t("error.home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

// Replaces the whole app, so it cannot rely on the providers.
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const text = dictionaries[readLocale()];
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {text["error.title"]}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{text["error.hint"]}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className={primaryAction}
          >
            {text["error.retry"]}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {text["error.home"]}
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // The last match is the current page.
    const path = matches[matches.length - 1]?.pathname.replace(/(.)\/+$/, "$1") ?? "/";
    const url = path.startsWith("/admin") ? undefined : absoluteUrl(path);
    const image = absoluteUrl("/og-image.jpg");

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Ziad El-Sayed — Frontend Developer" },
        {
          name: "description",
          content:
            "Portfolio of Ziad El-Sayed, frontend developer building responsive, scalable React and Next.js applications.",
        },
        { name: "author", content: "Ziad El-Sayed" },
        { name: "theme-color", content: "#f8f6f4", media: "(prefers-color-scheme: light)" },
        { name: "theme-color", content: "#100e0d", media: "(prefers-color-scheme: dark)" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Ziad El-Sayed" },
        { property: "og:locale", content: "en_US" },
        { property: "og:locale:alternate", content: "ar_EG" },
        ...(url ? [{ property: "og:url", content: url }] : []),
        ...(image ? [{ property: "og:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        ...(url ? [{ rel: "canonical", href: url }] : []),
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
        },
      ],
    };
  },
  // The editable texts are used on every public page, so they load once here.
  loader: () => loadSettings(),
  staleTime: 60_000,
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const locale = readLocale();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ScriptOnce>{themeBootstrapScript}</ScriptOnce>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SkipLink() {
  const { t } = useI18n();

  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-100"
    >
      {t("a11y.skip")}
    </a>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const settings = Route.useLoaderData();
  const isAdmin = location.pathname === "/admin" || location.pathname.startsWith("/admin/");

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider>
          {isAdmin ? (
            <Outlet />
          ) : (
            <SiteProvider value={settings}>
              <div className="flex min-h-screen flex-col">
                <SkipLink />
                <Navbar />
                <main id="main" tabIndex={-1} className="flex-1 outline-none">
                  {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
                  <Outlet />
                </main>
                <Footer />
              </div>
            </SiteProvider>
          )}
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

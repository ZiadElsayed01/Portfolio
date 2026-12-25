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
import bodyFont from "../assets/fonts/plus-jakarta-latin.woff2?url";
import displayFont from "../assets/fonts/space-grotesk-latin.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { loadSettings } from "@/lib/api/content";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { dictionaries, type Locale } from "@/lib/i18n/dictionaries";
import { localizePath } from "@/lib/i18n/url";
import { SiteProvider } from "@/lib/site";
import { absoluteUrl, GOOGLE_SITE_VERIFICATION } from "@/lib/seo";
import { ThemeProvider, themeBootstrapScript } from "@/lib/theme";
import { Navbar } from "@/features/layout/components/navbar";
import { Footer } from "@/features/layout/components/footer";
import { Toaster } from "@/components/ui/sonner";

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
  const locale = router.options.context.getLocale();
  const text = dictionaries[locale];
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
            href={localizePath("/", locale)}
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {text["error.home"]}
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
  getLocale: () => Locale;
}>()({
  head: ({ match, matches }) => {
    const locale = match.context.getLocale();
    // The last match is the current page. Its path carries no language prefix.
    const path = matches[matches.length - 1]?.pathname.replace(/(.)\/+$/, "$1") ?? "/";
    const inLanguage = (language: Locale) => absoluteUrl(localizePath(path, language));
    const isAdmin = path.startsWith("/admin");
    // A page that does not exist has no address to advertise.
    // An unknown path matches the root route alone.
    const missing = matches.length === 1 || matches.some((item) => item.status === "notFound");
    const url = isAdmin || missing ? undefined : inLanguage(locale);
    const alternates = url
      ? [
          { hrefLang: "en", href: inLanguage("en") },
          { hrefLang: "ar", href: inLanguage("ar") },
          { hrefLang: "x-default", href: inLanguage("en") },
        ]
      : [];
    const image = absoluteUrl("/og-image.jpg");
    const fallback = {
      en: {
        name: "Ziad El-Sayed",
        title: "Ziad El-Sayed — Frontend Developer",
        description:
          "Portfolio of Ziad El-Sayed, frontend developer building responsive, scalable React and Next.js applications.",
        ogLocale: "en_US",
        ogAlternate: "ar_EG",
      },
      ar: {
        name: "زياد السيد",
        title: "زياد السيد — مطوّر واجهات أمامية",
        description:
          "معرض أعمال زياد السيد، مطوّر واجهات أمامية يبني تطبيقات سريعة وقابلة للتوسع باستخدام React وNext.js.",
        ogLocale: "ar_EG",
        ogAlternate: "en_US",
      },
    }[locale];

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: fallback.title },
        { name: "description", content: fallback.description },
        { name: "author", content: fallback.name },
        ...(GOOGLE_SITE_VERIFICATION
          ? [{ name: "google-site-verification", content: GOOGLE_SITE_VERIFICATION }]
          : []),
        { name: "theme-color", content: "#f8f6f4", media: "(prefers-color-scheme: light)" },
        { name: "theme-color", content: "#100e0d", media: "(prefers-color-scheme: dark)" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: fallback.name },
        { property: "og:locale", content: fallback.ogLocale },
        { property: "og:locale:alternate", content: fallback.ogAlternate },
        ...(url ? [{ property: "og:url", content: url }] : []),
        ...(image ? [{ property: "og:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", type: "image/png" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        ...(url ? [{ rel: "canonical", href: url }] : []),
        ...alternates.map((alternate) => ({ rel: "alternate", ...alternate })),
        // The two files English text needs, fetched without waiting for the stylesheet.
        ...[bodyFont, displayFont].map((href) => ({
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href,
          crossOrigin: "anonymous" as const,
        })),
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
  const locale = useRouter().options.context.getLocale();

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

function PublicToaster() {
  const { locale } = useI18n();
  return (
    <Toaster
      richColors
      dir={locale === "ar" ? "rtl" : "ltr"}
      position={locale === "ar" ? "bottom-left" : "bottom-right"}
    />
  );
}

function RootComponent() {
  const { queryClient, getLocale } = Route.useRouteContext();
  const location = useLocation();
  const settings = Route.useLoaderData();
  const isAdmin = location.pathname === "/admin" || location.pathname.startsWith("/admin/");

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider locale={getLocale()}>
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
                <PublicToaster />
              </div>
            </SiteProvider>
          )}
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

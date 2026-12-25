import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Car, CircleAlert, Eye, EyeOff } from "lucide-react";
import { useEffect, useState, type KeyboardEvent } from "react";

import heroAsset from "@/assets/hero-480.webp";
import roadMobileAsset from "@/assets/login-road-mobile.webp";
import roadAsset from "@/assets/login-road.webp";
import { Skeleton } from "@/components/ui/skeleton";
import { CarLoader } from "@/features/admin/components/car-loader";
import { LoginField } from "@/features/admin/components/login-field";
import { api, imageSrc, isApiConfigured } from "@/lib/api/client";
import { useAuth } from "@/lib/auth";
import { withDefaults } from "@/lib/site/settings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const settings = useQuery({ queryKey: ["settings"], queryFn: api.getSettings });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [error, setError] = useState("");
  // Counts the refusals, so the same message shakes again on the next one.
  const [refused, setRefused] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      void navigate({ to: "/admin" });
    }
  }, [status, navigate]);

  // The picture and name the home page shows; nothing until the answer is in.
  const site = settings.isPending ? null : withDefaults(settings.data ?? {});
  const firstName = site ? (site.name.en || site.name.ar).trim().split(/\s+/)[0] : "";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login(email.trim(), password);
      await navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
      setRefused((count) => count + 1);
    } finally {
      setSubmitting(false);
    }
  }

  function watchCapsLock(event: KeyboardEvent<HTMLInputElement>) {
    setCapsLock(event.getModifierState("CapsLock"));
  }

  // A signed-in visitor is redirected, so don't flash the form at them.
  if (status !== "anonymous") {
    return (
      <CarLoader
        label={status === "loading" ? "Checking your session…" : "Opening your dashboard…"}
      />
    );
  }

  return (
    <main dir="ltr" lang="en" className="relative min-h-dvh overflow-hidden bg-black">
      <picture>
        <source media="(max-width: 767px)" srcSet={roadMobileAsset} />
        <img
          src={roadAsset}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover animate-[road-arrive_1.8s_var(--ease-out-expo)_both]"
        />
      </picture>
      {/* Dims the picture so the card stands out from it. */}
      <div aria-hidden className="absolute inset-0 bg-black/40" />

      <div className="relative flex min-h-dvh items-center justify-center p-3 md:py-8">
        <section
          aria-labelledby="login-title"
          className="w-full max-w-md rounded-3xl bg-card p-6 text-card-foreground shadow-2xl sm:p-9 animate-[panel-in_0.7s_var(--ease-out-expo)_0.15s_both]"
        >
          {site ? (
            <img
              src={site.heroImage ? imageSrc(site.heroImage) : heroAsset}
              alt=""
              width={72}
              height={72}
              className="mx-auto size-18 rounded-2xl object-cover ring-2 ring-primary ring-offset-4 ring-offset-card transition-transform duration-300 hover:-rotate-3 hover:scale-105"
            />
          ) : (
            <Skeleton className="mx-auto size-18 rounded-2xl" />
          )}
          <h1 id="login-title" className="mt-6 text-center text-3xl font-bold text-balance">
            {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
          </h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Sign in to manage your portfolio.
          </p>

          {!isApiConfigured ? (
            <p className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs">
              VITE_API_URL is not set. Add your backend URL to the environment variables.
            </p>
          ) : null}

          <form
            // Remounting would drop what was typed, so the class is swapped to replay it.
            className={cn(
              "mt-7 space-y-4",
              refused > 0 &&
                (refused % 2
                  ? "animate-[refused_0.4s_ease-in-out]"
                  : "animate-[refused-again_0.4s_ease-in-out]"),
            )}
            onSubmit={handleSubmit}
          >
            <LoginField
              label="Email"
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={submitting}
            />
            <LoginField
              label="Password"
              id="password"
              type={visible ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onKeyDown={watchCapsLock}
              onKeyUp={watchCapsLock}
              disabled={submitting}
              note={capsLock ? "Caps Lock is on." : undefined}
              action={
                <button
                  type="button"
                  onClick={() => setVisible((shown) => !shown)}
                  aria-label={visible ? "Hide password" : "Show password"}
                  aria-pressed={visible}
                  className="me-1.5 grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {visible ? (
                    <EyeOff className="size-4" aria-hidden />
                  ) : (
                    <Eye className="size-4" aria-hidden />
                  )}
                </button>
              }
            />

            {error ? (
              <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="group relative mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary font-semibold text-primary-foreground transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:ember-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0 disabled:cursor-wait disabled:hover:translate-y-0"
            >
              {/* Moves up to leave the car a lane of its own. */}
              <span className={cn("transition-[translate]", submitting && "-translate-y-2")}>
                {submitting ? "Signing in…" : "Sign in"}
              </span>
              {submitting ? (
                // The same car that loads the dashboard, on its way there.
                <Car
                  className="absolute bottom-1 left-0 size-4 animate-[drive-across_1.1s_linear_infinite]"
                  aria-hidden
                />
              ) : null}
            </button>
          </form>

          <a
            href="/"
            className="mx-auto mt-6 block w-fit rounded text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Back to the site
          </a>
        </section>
      </div>
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo } from "@/features/contact/data";
import { PageShell } from "@/features/shared/components/page-shell";
import { Reveal } from "@/features/shared/components/reveal";
import { SectionHeader } from "@/features/shared/components/section-header";
import { api, isApiConfigured } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/site";
import { whatsappUrl } from "@/lib/site/settings";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ziad El-Sayed" },
      {
        name: "description",
        content:
          "Get in touch with Ziad El-Sayed, frontend developer based in Cairo, Egypt — email, phone, GitHub and LinkedIn.",
      },
      { property: "og:title", content: "Contact — Ziad El-Sayed" },
      {
        property: "og:description",
        content: "Open to new opportunities and interesting frontend projects.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, tl } = useI18n();
  const site = useSite();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const details = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: MessageCircle,
      label: t("contact.phone"),
      value: site.phone,
      href: whatsappUrl(site.phone),
      whatsapp: true,
    },
    { icon: MapPin, label: t("contact.location"), value: tl(site.location) },
  ].filter((detail) => detail.value);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");

    const data = new FormData(event.currentTarget);
    const formData = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      if (isApiConfigured) {
        await api.createMessage(formData);
        setSent(true);
      } else {
        const response = await fetch(`https://formspree.io/f/${contactInfo.formspreeFormId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setSent(true);
        } else {
          const result = await response.json();
          setError(result.error || t("contact.form.failed"));
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("contact.form.failed"));
    } finally {
      setSending(false);
    }
  }

  return (
    <PageShell>
      <SectionHeader
        eyebrow={t("nav.contact")}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {details.map((detail, index) => (
            <Reveal key={detail.label} delay={index * 0.05}>
              <div className="surface-panel flex items-center gap-4 p-5">
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full ${detail.whatsapp ? "bg-[#25D366]/12 text-[#25D366]" : "bg-primary/12 text-primary"}`}
                >
                  <detail.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`block truncate text-sm font-semibold ${detail.whatsapp ? "hover:text-[#25D366]" : "hover:text-primary"}`}
                      dir="ltr"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold">{detail.value}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-3">
              {site.github ? (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-[#24292f] text-[#24292f] hover:bg-[#24292f] hover:text-white dark:bg-[#24292f] dark:text-white dark:border-transparent"
                >
                  <a href={site.github} target="_blank" rel="noreferrer">
                    <Github className="size-4" />
                    GitHub
                  </a>
                </Button>
              ) : null}
              {site.linkedin ? (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-[#006699] text-[#006699] hover:bg-[#0077b5] hover:text-white dark:bg-[#0077b5] dark:text-white dark:border-transparent"
                >
                  <a href={site.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin className="size-4" />
                    LinkedIn
                  </a>
                </Button>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="surface-panel space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="name">{t("contact.form.name")}</Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={100}
                required
                disabled={sending || sent}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t("contact.form.email")}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                disabled={sending || sent}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">{t("contact.form.message")}</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                maxLength={5000}
                required
                disabled={sending || sent}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full"
              disabled={sending || sent}
            >
              {sending
                ? t("contact.form.sending")
                : sent
                  ? t("contact.form.sentButton")
                  : t("contact.form.submit")}
            </Button>
            {sent ? (
              <Button
                type="button"
                variant="ghost"
                className="w-full rounded-full"
                onClick={(event) => {
                  event.currentTarget.form?.reset();
                  setSent(false);
                }}
              >
                {t("contact.form.another")}
              </Button>
            ) : null}
            <div aria-live="polite" className="text-center text-sm">
              {error ? (
                <p className="text-destructive">{error}</p>
              ) : (
                <p className="text-muted-foreground">
                  {sent ? t("contact.form.sent") : t("contact.outro")}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </PageShell>
  );
}

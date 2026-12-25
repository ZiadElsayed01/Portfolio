import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo } from "@/features/contact/data";
import { PageShell } from "@/features/shared/components/page-shell";
import { Reveal } from "@/features/shared/components/reveal";
import { SectionHeader } from "@/features/shared/components/section-header";
import { api, isApiConfigured } from "@/lib/api/client";
import { pageMeta } from "@/lib/page-meta";
import { useI18n } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/dictionaries";
import { useSite } from "@/lib/site";
import { whatsappUrl } from "@/lib/site/settings";

export const Route = createFileRoute("/contact")({
  head: ({ match }) => ({ meta: pageMeta("contact", match.context.getLocale()) }),
  component: ContactPage,
});

const TOPICS: { id: string; key: TranslationKey }[] = [
  { id: "project", key: "contact.form.topic.project" },
  { id: "job", key: "contact.form.topic.job" },
  { id: "collab", key: "contact.form.topic.collab" },
  { id: "general", key: "contact.form.topic.general" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactPage() {
  const { locale, t, tl } = useI18n();
  const site = useSite();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState<string>("");
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [shakeCount, setShakeCount] = useState(0);

  const nameValid = name.trim().length >= 2;
  const emailValid = EMAIL_RE.test(email.trim());
  const messageValid = message.trim().length >= 5;
  const progress =
    ((nameValid ? 1 : 0) + (emailValid ? 1 : 0) + (messageValid ? 1 : 0)) / 3;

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

    const selectedTopic = TOPICS.find((item) => item.id === topic);
    const trimmedMessage = message.trim();
    const formattedMessage = selectedTopic
      ? `[${t(selectedTopic.key)}]\n${trimmedMessage}`
      : trimmedMessage;

    const formData = {
      name: name.trim(),
      email: email.trim(),
      message: formattedMessage,
    };

    try {
      if (isApiConfigured) {
        await api.createMessage(formData);
      } else {
        const response = await fetch(`https://formspree.io/f/${contactInfo.formspreeFormId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.error || t("contact.form.failed"));
        }
      }

      setSentName(formData.name);
      setSent(true);
      toast.success(t("contact.toast.sentTitle"), {
        description: t("contact.form.sent"),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : t("contact.form.failed");
      setError(msg);
      setShakeCount((count) => count + 1);
      toast.error(t("contact.toast.failedTitle"), {
        description: msg,
      });
    } finally {
      setSending(false);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
    setTopic("");
    setError("");
    setSent(false);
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
              <div className="surface-panel flex items-center gap-4 p-5 transition-colors hover:border-primary/40">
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
          <div className="surface-panel relative overflow-hidden">
            {/* Animated completion bar along the top edge */}
            <div className="h-1 w-full bg-muted/60" aria-hidden>
              <motion.div
                className="h-full bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: sent ? 1 : progress }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                style={{ transformOrigin: locale === "ar" ? "100% 50%" : "0% 50%" }}
              />
            </div>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent-state"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-center px-6 py-14 text-center"
                >
                  <div className="relative">
                    <motion.span
                      aria-hidden
                      initial={{ scale: 0.6, opacity: 0.7 }}
                      animate={{ scale: 1.75, opacity: 0 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full bg-primary/30"
                    />
                    <motion.div
                      initial={{ scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
                      className="relative grid size-16 place-items-center rounded-full bg-primary/15 text-primary"
                    >
                      <CheckCircle2 className="size-9" aria-hidden />
                    </motion.div>
                    <motion.span
                      aria-hidden
                      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.1, 0.8], x: 24, y: -22 }}
                      transition={{ duration: 0.9, delay: 0.15 }}
                      className="absolute top-0 right-0 text-primary"
                    >
                      <Sparkles className="size-4" />
                    </motion.span>
                  </div>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14 }}
                    className="mt-6 font-display text-2xl font-bold"
                  >
                    {t("contact.form.sentTitle")}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground"
                  >
                    {t("contact.form.sent")}
                  </motion.p>

                  {sentName ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.26 }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs text-muted-foreground"
                    >
                      <Check className="size-3.5 text-primary" aria-hidden />
                      <span>{sentName}</span>
                    </motion.div>
                  ) : null}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="rounded-full px-6"
                      onClick={handleReset}
                    >
                      <RotateCcw className="size-4" aria-hidden />
                      {t("contact.form.another")}
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.form
                  key="form-state"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    shakeCount > 0
                      ? { opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] }
                      : { opacity: 1, y: 0, x: 0 }
                  }
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5 p-6"
                >
                  {/* Interactive topic selector pills */}
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {t("contact.form.topicLabel")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((item) => {
                        const active = topic === item.id;
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setTopic(active ? "" : item.id)}
                            disabled={sending}
                            aria-pressed={active}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                                : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                            }`}
                          >
                            {t(item.key)}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="name">{t("contact.form.name")}</Label>
                      {nameValid ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center text-primary"
                          aria-hidden
                        >
                          <Check className="size-3.5" />
                        </motion.span>
                      ) : null}
                    </div>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute top-1/2 inset-s-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden
                      />
                      <Input
                        id="name"
                        name="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder={t("contact.form.namePlaceholder")}
                        autoComplete="name"
                        maxLength={100}
                        required
                        disabled={sending}
                        dir="auto"
                        className="ps-9 transition-shadow focus-visible:ring-2"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="email">{t("contact.form.email")}</Label>
                      {emailValid ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center text-primary"
                          aria-hidden
                        >
                          <Check className="size-3.5" />
                        </motion.span>
                      ) : null}
                    </div>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute top-1/2 inset-s-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden
                      />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder={t("contact.form.emailPlaceholder")}
                        autoComplete="email"
                        maxLength={254}
                        required
                        disabled={sending}
                        className="ps-9 transition-shadow focus-visible:ring-2"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="message">{t("contact.form.message")}</Label>
                      <span className="text-[11px] text-muted-foreground tabular-nums">
                        {message.length} / 5000
                      </span>
                    </div>
                    <div className="relative">
                      <MessageSquare
                        className="pointer-events-none absolute top-3 inset-s-3 size-4 text-muted-foreground"
                        aria-hidden
                      />
                      <Textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder={t("contact.form.messagePlaceholder")}
                        rows={5}
                        maxLength={5000}
                        required
                        disabled={sending}
                        dir="auto"
                        className="ps-9 transition-shadow focus-visible:ring-2"
                      />
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: sending ? 1 : 1.01 }}
                    whileTap={{ scale: sending ? 1 : 0.98 }}
                  >
                    <Button
                      type="submit"
                      size="lg"
                      className="group w-full rounded-full"
                      disabled={sending}
                    >
                      {sending ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden />
                          {t("contact.form.sending")}
                        </>
                      ) : (
                        <>
                          {t("contact.form.submit")}
                          <Send
                            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                            aria-hidden
                          />
                        </>
                      )}
                    </Button>
                  </motion.div>

                  <div aria-live="polite" className="text-center text-sm">
                    {error ? (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-destructive"
                      >
                        {error}
                      </motion.p>
                    ) : (
                      <p className="text-muted-foreground">{t("contact.outro")}</p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}

import { contactInfo } from "@/features/contact/data";
import { dictionaries, type Localized, type TranslationKey } from "@/lib/i18n/dictionaries";

/** The texts and pictures that can be edited from the dashboard. */
export type SiteSettings = {
  greeting: Localized;
  name: Localized;
  role: Localized;
  tagline: Localized;
  stack: string;
  years: string;
  heroImage: string;
  aboutImage: string;
  aboutSubtitle: Localized;
  bio1: Localized;
  bio2: Localized;
  degree: Localized;
  school: Localized;
  studyPeriod: Localized;
  gpa: Localized;
  location: Localized;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
};

const both = (key: TranslationKey): Localized => ({
  en: dictionaries.en[key],
  ar: dictionaries.ar[key],
});

/** What the site shows until something is saved from the dashboard. */
export const defaultSettings: SiteSettings = {
  greeting: both("home.greeting"),
  name: both("home.name"),
  role: both("home.role"),
  tagline: both("home.tagline"),
  stack: "React | Next",
  years: "1+",
  heroImage: "",
  aboutImage: "",
  aboutSubtitle: both("about.subtitle"),
  bio1: both("about.p1"),
  bio2: both("about.p2"),
  degree: both("about.degree"),
  school: both("about.school"),
  studyPeriod: both("about.period"),
  gpa: both("about.cgpa"),
  location: both("contact.locationValue"),
  email: contactInfo.email,
  phone: contactInfo.phone,
  github: contactInfo.github,
  linkedin: contactInfo.linkedin,
};

/** A saved field wins even when empty, so clearing one removes it from the site. */
export function withDefaults(saved: Partial<SiteSettings>): SiteSettings {
  return { ...defaultSettings, ...saved };
}

/** The phone number on the site opens a WhatsApp chat. */
export function whatsappUrl(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

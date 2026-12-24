import type { Locale } from "@/lib/i18n/dictionaries";

type PageText = { title: string; description: string; summary: string };

// `description` is what search results show; `summary` is the social card text.
const PAGES = {
  home: {
    en: {
      title: "Ziad El-Sayed — Frontend Developer Portfolio",
      description:
        "Frontend developer specialising in React, Next.js and TypeScript. Explore projects, experience and skills.",
      summary: "React and Next.js developer building responsive, scalable web applications.",
    },
    ar: {
      title: "زياد السيد — مطوّر واجهات أمامية",
      description:
        "مطوّر واجهات أمامية متخصص في React وNext.js وTypeScript. تعرّف على مشاريعي وخبراتي ومهاراتي.",
      summary: "مطوّر React وNext.js يبني تطبيقات ويب سريعة الاستجابة وقابلة للتوسع.",
    },
  },
  about: {
    en: {
      title: "About — Ziad El-Sayed",
      description:
        "Frontend developer with expertise in TypeScript, React, Next.js, Tailwind CSS and RESTful APIs, plus a Computer Science degree from Suez Canal University.",
      summary: "Get to know Ziad El-Sayed: frontend engineer, mentor and continuous learner.",
    },
    ar: {
      title: "نبذة عني — زياد السيد",
      description:
        "مطوّر واجهات أمامية بخبرة في TypeScript وReact وNext.js وTailwind CSS وواجهات REST، وخريج علوم الحاسب من جامعة قناة السويس.",
      summary: "تعرّف على زياد السيد: مهندس واجهات أمامية ومرشد ومتعلّم مستمر.",
    },
  },
  experience: {
    en: {
      title: "Experience — Ziad El-Sayed",
      description:
        "Frontend roles at SavvyHost, Huma-Volve, Route Academy, DEPI and GDSC — dashboards, Next.js rendering strategies, React components and mentoring.",
      summary: "Professional frontend experience, internships and technical leadership.",
    },
    ar: {
      title: "الخبرات — زياد السيد",
      description:
        "خبرات في تطوير الواجهات الأمامية لدى SavvyHost وHuma-Volve وRoute Academy وDEPI: لوحات تحكم واستراتيجيات العرض في Next.js ومكونات React.",
      summary: "خبرة عملية في الواجهات الأمامية وتدريبات وقيادة تقنية.",
    },
  },
  projects: {
    en: {
      title: "Projects — Ziad El-Sayed",
      description:
        "Selected frontend projects: a school management system, a medical system, an exam app, the MIS web application, FreshCart e-commerce and more.",
      summary: "A showcase of recent React, Next.js and TypeScript work.",
    },
    ar: {
      title: "المشاريع — زياد السيد",
      description:
        "مشاريع مختارة في الواجهات الأمامية: نظام إدارة مدرسي، نظام طبي، تطبيق امتحانات، متجر FreshCart وغيرها.",
      summary: "أحدث الأعمال باستخدام React وNext.js وTypeScript.",
    },
  },
  skills: {
    en: {
      title: "Skills — Ziad El-Sayed",
      description:
        "Tools and technologies: React, Next.js, TypeScript, Tailwind CSS, Redux, React Query, Shadcn UI, Node.js, MongoDB and more.",
      summary: "Frontend, styling, backend and soft skills at a glance.",
    },
    ar: {
      title: "المهارات — زياد السيد",
      description:
        "الأدوات والتقنيات: React وNext.js وTypeScript وTailwind CSS وRedux وReact Query وShadcn UI وNode.js وMongoDB وغيرها.",
      summary: "مهارات الواجهات الأمامية والتنسيق والخلفية والمهارات الشخصية.",
    },
  },
  contact: {
    en: {
      title: "Contact — Ziad El-Sayed",
      description:
        "Get in touch with Ziad El-Sayed, frontend developer based in Cairo, Egypt — email, phone, GitHub and LinkedIn.",
      summary: "Open to new opportunities and interesting frontend projects.",
    },
    ar: {
      title: "تواصل معي — زياد السيد",
      description:
        "تواصل مع زياد السيد، مطوّر واجهات أمامية في القاهرة، مصر: البريد الإلكتروني والهاتف وGitHub وLinkedIn.",
      summary: "متاح لفرص جديدة ومشاريع واجهات أمامية مميزة.",
    },
  },
} satisfies Record<string, Record<Locale, PageText>>;

export function pageMeta(page: keyof typeof PAGES, locale: Locale) {
  const { title, description, summary } = PAGES[page][locale];
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: summary },
    // The size of public/og-image.jpg, so the first share already shows the card.
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
  ];
}

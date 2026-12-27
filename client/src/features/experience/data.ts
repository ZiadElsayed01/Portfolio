import type { Localized } from "@/lib/i18n/dictionaries";
import targetLogo from "@/assets/TargetDigitalSolutions.jpeg";
import elevateLogo from "@/assets/elevate.png";
import routeLogo from "@/assets/route.png";

export type ExperienceItem = {
  id: string;
  role: Localized;
  company: string;
  logo?: string;
  type: Localized;
  period: Localized;
  bullets: Localized[];
  featured?: boolean;
};

export const experiences: ExperienceItem[] = [
  {
    id: "target-digital-solutions",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Target Digital Solutions",
    logo: targetLogo,
    type: { en: "Full-time", ar: "دوام كامل" },
    period: {
      en: "August 2026 — Present",
      ar: "أغسطس 2026 — حتى الآن",
    },
    bullets: [
      {
        en: "Built and maintained bilingual (Arabic/English) production web platforms using Next.js, React, Tailwind CSS, and Shadcn UI, including Vet Pen, Sabortk, Business Index Sentiments, Newsroom, and Target Digital Solutions",
        ar: "طوّرت وصُنت منصات ويب إنتاجية ثنائية اللغة (عربي/إنجليزي) باستخدام Next.js وReact وTailwind CSS وShadcn UI، من بينها قلم بيطري وSabortk وBusiness Index Sentiments وصالة التحرير وموقع تارجت للحلول الرقمية",
      },
      {
        en: "Engineered complex user experiences including live commodity exchanges, EdTech marketplaces, corporate training portals, and AI-assisted editorial newsrooms with full RTL/LTR support",
        ar: "بنيت تجارب مستخدم متقدمة شملت بورصات السلع اللحظية، المتاجر التعليمية، منصات التدريب المؤسسي، وصالات التحرير الرقمية المدعومة بالذكاء الاصطناعي مع دعم كامل للاتجاهين RTL/LTR",
      },
      {
        en: "Integrated frontend applications with RESTful APIs and Node.js backend services, optimizing authentication, data fetching, state management, and SEO",
        ar: "دمجت الواجهات الأمامية مع واجهات RESTful APIs وخدمات Node.js الخلفية مع تحسين المصادقة وجلب البيانات وإدارة الحالة وتحسين محركات البحث (SEO)",
      },
      {
        en: "Developed and enhanced private internal company dashboards for content management, commerce operations, editorial workflows, and analytics",
        ar: "طوّرت وحسّنت لوحات تحكم داخلية خاصة بالشركة لإدارة المحتوى والعمليات التجارية وسير العمل التحريري والتحليلات",
      },
    ],
    featured: true,
  },
  {
    id: "elevatetech",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Elevate Tech",
    logo: elevateLogo,
    type: { en: "Part-time", ar: "دوام جزئي" },
    period: {
      en: "February 2026 — August 2026",
      ar: "فبراير 2026 — أغسطس 2026",
    },
    bullets: [
      {
        en: "Developed responsive web applications using Next.js (App Router) and React",
        ar: "طورت تطبيقات ويب متجاوبة باستخدام Next.js (App Router) وReact",
      },
      {
        en: "Implemented dynamic UI components and optimized application structure for scalability and performance",
        ar: "نفذت مكونات واجهات ديناميكية وحسّنت هيكلة التطبيق لدعم قابلية التوسع والأداء",
      },
      {
        en: "Integrated RESTful APIs and managed client-side and server-side data fetching in Next.js",
        ar: "دمجت واجهات RESTful APIs وأدرت جلب البيانات على جانبي العميل والخادم في Next.js",
      },
      {
        en: "Collaborated in an Agile team environment on feature development, debugging, and continuous improvement",
        ar: "عملت ضمن فريق Agile في تطوير الميزات، وإصلاح الأخطاء، والتحسين المستمر للتطبيق",
      },
    ],
    featured: true,
  },
  {
    id: "savvyhost",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "SavvyHost",
    type: { en: "Part-time", ar: "دوام جزئي" },
    period: { en: "July 2025 — October 2025", ar: "يوليو 2025 — أكتوبر 2025" },
    bullets: [
      {
        en: "Optimized websites using Next.js rendering strategies (SSR, CSR, ISR) to improve performance, SEO and user experience",
        ar: "حسّنت أداء المواقع باستخدام استراتيجيات العرض في Next.js (SSR وCSR وISR) لتحسين الأداء وتحسين محركات البحث وتجربة المستخدم",
      },
      {
        en: "Built and customized interactive dashboards for efficient data visualization and content management",
        ar: "بنيت ولوحات تحكم تفاعلية قابلة للتخصيص لعرض البيانات وإدارة المحتوى بكفاءة",
      },
      {
        en: "Enhanced usability for clients and internal teams through intuitive interface design",
        ar: "حسّنت سهولة الاستخدام للعملاء والفرق الداخلية عبر تصميم واجهات بديهية",
      },
    ],
    featured: true,
  },
  {
    id: "huma-volve",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Huma-Volve",
    type: { en: "Training", ar: "تدريب" },
    period: { en: "September 2025 — October 2025", ar: "سبتمبر 2025 — أكتوبر 2025" },
    bullets: [
      {
        en: "Developed responsive web applications using React.js, TypeScript and Tailwind CSS",
        ar: "طوّرت تطبيقات ويب متجاوبة باستخدام React.js وTypeScript وTailwind CSS",
      },
      {
        en: "Integrated RESTful APIs and implemented reusable UI components",
        ar: "دمجت واجهات REST ونفّذت مكوّنات واجهة قابلة لإعادة الاستخدام",
      },
      {
        en: "Enhanced user experience and performance through clean, optimized code",
        ar: "حسّنت تجربة المستخدم والأداء عبر كود نظيف ومُحسَّن",
      },
    ],
    featured: false,
  },
  {
    id: "route",
    role: { en: "Full Stack Developer Intern", ar: "متدرّب تطوير متكامل" },
    company: "Route Academy",
    logo: routeLogo,
    type: { en: "Internship", ar: "تدريب" },
    period: { en: "March 2024 — April 2025", ar: "مارس 2024 — أبريل 2025" },
    bullets: [
      {
        en: "Mastered core full stack technologies including Node.js, Express.js, MongoDB, React and Next.js",
        ar: "أتقنت تقنيات التطوير المتكامل الأساسية: Node.js وExpress.js وMongoDB وReact وNext.js",
      },
      {
        en: "Built and integrated RESTful APIs with frontend applications for seamless data flow",
        ar: "بنيت ودمجت واجهات REST مع التطبيقات الأمامية لتدفق بيانات سلس",
      },
      {
        en: "Developed responsive, scalable web apps with React and Bootstrap",
        ar: "طوّرت تطبيقات ويب متجاوبة وقابلة للتوسع باستخدام React وBootstrap",
      },
      {
        en: "Collaborated with agile teams using Git for version control",
        ar: "تعاونت مع فرق أجايل باستخدام Git لإدارة الإصدارات",
      },
    ],
    featured: false,
  },
  {
    id: "depi",
    role: { en: "React.js Front-End Developer", ar: "متدرّب تطوير واجهات React.js" },
    company: "Digital Egyptian Pioneer (DEPI)",
    type: { en: "Internship", ar: "تدريب" },
    period: { en: "April 2024 — October 2024", ar: "أبريل 2024 — أكتوبر 2024" },
    bullets: [
      {
        en: "Developed 10+ reusable, modular React components, reducing code duplication by 30%",
        ar: "طوّرت أكثر من 10 مكوّنات React قابلة لإعادة الاستخدام، ما قلّل تكرار الكود بنسبة 30%",
      },
      {
        en: "Managed state effectively using React Hooks and Context API",
        ar: "أدرت الحالة بفعالية باستخدام React Hooks وContext API",
      },
      {
        en: "Integrated RESTful APIs with Axios, boosting API response times by 15%",
        ar: "دمجت واجهات REST باستخدام Axios، ما حسّن أزمنة الاستجابة بنسبة 15%",
      },
      {
        en: "Enhanced web application performance by 20% through code optimization",
        ar: "حسّنت أداء التطبيقات بنسبة 20% عبر تحسين الكود",
      },
    ],
    featured: false,
  },
];

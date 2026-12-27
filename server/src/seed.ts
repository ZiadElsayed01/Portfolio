import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import { ADMIN_EMAIL, ADMIN_PASSWORD } from "./config/env.js";
import { AdminModel } from "./models/Admin.js";
import { ExperienceModel } from "./models/Experience.js";
import { ProjectModel } from "./models/Project.js";
import { SkillGroupModel } from "./models/SkillGroup.js";

type Localized = { en: string; ar: string };

const projects = [
  {
    slug: "vet-pen",
    title: "Vet Pen",
    titleAr: "قلم بيطري",
    category: "team",
    year: "2026",
    description: {
      en: "A comprehensive Arabic & English veterinary, poultry, livestock, and agribusiness portal featuring live commodity exchanges, market news, ship tracking, company directories, veterinary jobs, and an integrated private admin dashboard.",
      ar: "بوابة متكاملة للقطاع البيطري والداجني والثروة الحيوانية باللغتين العربية والإنجليزية، تضم بورصات السلع والأعلاف اليومية، أخبار السوق، حركة السفن بالموانئ، دليل الشركات، سوق ووظائف بيطرية، مع لوحة تحكم إدارية خاصة.",
    },
    longDescription: {
      en: "Vet Pen (قلم بيطري) is a large-scale digital portal serving the veterinary, poultry, livestock, aquaculture, and agricultural sectors in Egypt and the region. Built with React 19, Redux Toolkit, React Router DOM, Tailwind CSS, Bootstrap, and i18next for full bilingual (Arabic/English) support. The platform delivers real-time commodity and feed price tickers, poultry and livestock exchanges, bank exchange rates, local and global agricultural news, ship movement and corn shipment tracking at Egyptian ports, a GPS-enabled directory of farms, feed mills, and companies, a veterinary marketplace, a jobs board, scientific veterinary articles, and podcasts. Alongside the public portal, it is powered by a comprehensive private admin dashboard (built with React 19, Redux Toolkit, TanStack React Table, CKEditor 5, ApexCharts, Formik, and Yup) for managing news, daily commodity prices, sponsors, ads, companies, jobs, and subscribers.",
      ar: "قلم بيطري (Vet Pen) هو بوابة رقمية متكاملة تخدم القطاع البيطري والداجني والثروة الحيوانية والاستزراع السمكي والزراعة في مصر والمنطقة. تم تطوير المنصة باستخدام React 19 وRedux Toolkit وReact Router DOM وTailwind CSS وBootstrap وi18next لدعم كامل للغتين العربية والإنجليزية. توفر المنصة شريط أسعار مباشر للسلع والأعلاف، بورصات الدواجن والماشية والبيض والأسماك، أسعار البنوك والصرف، أخبار محلية وعالمية واقتصادية، متابعة حركة السفن وشحنات الذرة والإفراجات بالموانئ المصرية، دليل GPS للمزارع ومصانع الأعلاف والشركات، سوقاً بيطرياً، بوابة وظائف بيطرية، مقالات علمية متخصصة، وبودكاست. إلى جانب الموقع العام، يدير المنصة لوحة تحكم إدارية خاصة وشاملة (مبنية بـ React 19 وRedux Toolkit وTanStack React Table وCKEditor 5 وApexCharts وFormik وYup) لإدارة الأخبار والبورصات اليومية والشركات والإعلانات والوظائف والمشتركين.",
    },
    technologies: [
      "React 19",
      "Redux Toolkit",
      "React Router DOM",
      "Tailwind CSS",
      "Bootstrap",
      "DaisyUI",
      "Headless UI",
      "Axios",
      "i18next",
      "React-i18next",
      "Framer Motion",
      "Recharts",
      "ApexCharts",
      "Chart.js",
      "TanStack React Table",
      "Formik",
      "Yup",
      "CKEditor 5",
      "Swiper",
      "DOMPurify",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: true,
    demo: "https://www.vet-pen.com/",
    order: 0,
  },
  {
    slug: "sabortk",
    title: "Sabortk",
    titleAr: "",
    category: "team",
    year: "2026",
    description: {
      en: "An Egyptian EdTech marketplace connecting high-school students with verified teachers to buy instant lesson activation codes, study books, and school supplies, with an active student community and a private admin dashboard.",
      ar: "منصة تعليمية وسوق رقمي مصري يربط طلاب المرحلة الثانوية بأفضل المدرسين لشراء أكواد الدروس الفورية والكتب والمستلزمات الدراسية، مع مجتمع طلابي نشط ولوحة تحكم إدارية خاصة.",
    },
    longDescription: {
      en: "Sabortk is a bilingual (Arabic/English) EdTech e-commerce platform and learning marketplace built with Next.js 16, React 19, Tailwind CSS, next-intl, Redux Toolkit, and TanStack React Query. It enables students to purchase instant digital lesson activation codes, browse teacher stores and study books, interact in a student-teacher community, manage wishlists and orders, and authenticate via email or Google OAuth. Behind the scenes, the platform is powered by a private admin dashboard (built with React 19, Redux Toolkit, TanStack React Table, CKEditor 5, ApexCharts, Formik, and Yup) for managing teachers, lesson codes, products, orders, community posts, and analytics.",
      ar: "سبورتك (Sabortk) هي منصة تعليمية ومتجر إلكتروني ثنائي اللغة (عربي/إنجليزي) مبنية باستخدام Next.js 16 وReact 19 وTailwind CSS وnext-intl وRedux Toolkit وTanStack React Query. تتيح المنصة للطلاب شراء أكواد تفعيل الدروس أونلاين وتسلّمها خلال ثوانٍ، تصفح متجر سبورتك ومتاجر المدرسين والكتب والمستلزمات الدراسية، التفاعل داخل مجتمع طلابي مع المدرسين، إدارة الطلبات والمفضلة، وتسجيل الدخول بالبريد الإلكتروني أو Google OAuth. كما تعتمد المنصة على لوحة تحكم إدارية خاصة (مبنية بـ React 19 وRedux Toolkit وTanStack React Table وCKEditor 5 وApexCharts وFormik وYup) لإدارة المدرسين والأكواد والمنتجات والطلبات والمجتمع والتقارير.",
    },
    technologies: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "next-intl",
      "Redux Toolkit",
      "TanStack React Query",
      "React Hook Form",
      "Axios",
      "Google OAuth",
      "Swiper",
      "Lucide React",
      "TanStack React Table",
      "CKEditor 5",
      "ApexCharts",
      "Formik",
      "Yup",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: true,
    demo: "https://www.sabortk.com/ar",
    order: 1,
  },
  {
    slug: "business-index-sentiments",
    title: "Business Index Sentiments",
    titleAr: "",
    category: "team",
    year: "2026",
    description: {
      en: "A comprehensive business education, executive training, and knowledge platform offering expert-led courses, VIP memberships, a book store, events, a job bank, enterprise training solutions, and a private admin dashboard.",
      ar: "منصة متكاملة للتعليم والتدريب الإداري والمعرفة المؤسسية، تضم دورات تدريبية متخصصة، باقات عضويات واشتراكات، متجر كتب، فعاليات، بنك وظائف، حلول تدريب للشركات، ولوحة تحكم إدارية خاصة.",
    },
    longDescription: {
      en: "Business Index Sentiments (BIS) is a full-scale business knowledge and corporate training ecosystem built with React, React Router DOM, Tailwind CSS, Material Tailwind, Headless UI, TanStack React Query, React Hook Form, Zod, and Axios. The platform provides expert-led business courses with advanced filtering, instructor profiles, tiered membership packages, an integrated book and resource store with checkout, live events and webinars, editorial blogs, a dedicated BIS Job Bank, and enterprise team training and strategic advisory programs. It is managed through a private admin dashboard (built with React 19, Redux Toolkit, TanStack React Table, ApexCharts, Formik, and Yup) handling courses, memberships, orders, events, and content.",
      ar: "منصة Business Index Sentiments (BIS) هي منظومة متكاملة للمعرفة الإدارية والتدريب المهني وتطوير فرق العمل، مبنية باستخدام React وReact Router DOM وTailwind CSS وMaterial Tailwind وHeadless UI وTanStack React Query وReact Hook Form وZod وAxios. تقدم المنصة دورات تدريبية احترافية مع بحث وفلترة متقدمة، ملفات المدربين والخبراء، باقات عضويات واشتراكات متنوعة، متجر للكتب والموارد التعليمية مع سلة ومراحل دفع، فعاليات وندوات، مدونة متخصصة، بنك وظائف، وبرامج تدريب واستشارات للشركات. وتُدار المنصة عبر لوحة تحكم إدارية خاصة (مبنية بـ React 19 وRedux Toolkit وTanStack React Table وApexCharts وFormik وYup) لإدارة الدورات والعضويات والطلبات والفعاليات والمحتوى.",
    },
    technologies: [
      "React",
      "React Router DOM",
      "Tailwind CSS",
      "Material Tailwind",
      "Headless UI",
      "TanStack React Query",
      "React Hook Form",
      "Zod",
      "Axios",
      "Swiper",
      "Redux Toolkit",
      "TanStack React Table",
      "ApexCharts",
      "Formik",
      "Yup",
      "Bootstrap",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: true,
    demo: "https://www.businessindexsentiments.com/",
    order: 2,
  },
  {
    slug: "target-digital-solutions",
    title: "Target Digital Solutions",
    titleAr: "تارجت للحلول الرقمية",
    category: "team",
    year: "2026",
    description: {
      en: "An interactive bilingual corporate website for Target Digital Solutions showcasing digital transformation services, enterprise software solutions, clients, careers, and smooth motion-driven user experiences.",
      ar: "الموقع الرسمي ثنائي اللغة لشركة تارجت للحلول الرقمية، يعرض خدمات التحول الرقمي والأنظمة والحلول البرمجية وشركاء النجاح والوظائف بتجربة تفاعلية غنية بالحركة والوضعين الليلي والنهاري.",
    },
    longDescription: {
      en: "Target Digital Solutions (تارجت للحلول الرقمية) is the official bilingual (Arabic/English) corporate web presence for Target Group's digital engineering arm. Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Shadcn UI, Base UI, and next-intl with seamless RTL/LTR and Light/Dark theme switching. The site delivers an interactive, motion-rich experience powered by Framer Motion, GSAP, SplitType, and Lenis smooth scrolling, featuring dedicated pages for services, industry solutions, client success partners, job openings with category filters, FAQs, and consultation requests backed by React Hook Form, Zod, and TanStack React Query.",
      ar: "تارجت للحلول الرقمية (Target Digital Solutions) هو الموقع المؤسسي الرسمي ثنائي اللغة (عربي/إنجليزي) لشركة تارجت، مبني باستخدام Next.js 16 وReact 19 وTypeScript وTailwind CSS v4 وShadcn UI وBase UI وnext-intl مع دعم كامل للاتجاهين RTL/LTR والتبديل بين الوضع الليلي والنهاري. يتميز الموقع بتجربة بصرية وحركية سلسة عبر Framer Motion وGSAP وSplitType وLenis، ويضم صفحات متكاملة للخدمات والحلول الرقمية وشركاء النجاح والوظائف مع فلترة حسب التخصص والأسئلة الشائعة وحجز الاستشارات باستخدام React Hook Form وZod وTanStack React Query.",
    },
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Shadcn UI",
      "Base UI",
      "next-intl",
      "next-themes",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "TanStack React Query",
      "React Hook Form",
      "Zod",
      "Embla Carousel",
      "Lucide React",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: true,
    demo: "https://tech.target-group.org/ar",
    order: 3,
  },
  {
    slug: "newsroom",
    title: "Newsroom",
    titleAr: "صالة التحرير",
    category: "team",
    year: "2026",
    description: {
      en: "An AI-powered digital newsroom and editorial management suite featuring an interactive isometric newsroom hub, central Kanban desk, live wires, Tiptap editorial workflows, AI writing tools, commercial studio, social media hub, and digital newspaper publishing.",
      ar: "منظومة ذكية متكاملة لإدارة صالات التحرير والمؤسسات الإعلامية، تضم خريطة تفاعلية لصالة التحرير، ديسك مركزي بنظام كانبان، وكالات أنباء لحظية، أدوات ذكاء اصطناعي للتدقيق والـ SEO، ستوديو تجاري، سوشيال هاب، وإدارة الجريدة الرقمية.",
    },
    longDescription: {
      en: "Newsroom (صالة التحرير) is an enterprise-grade editorial CMS and newsroom operations platform built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Shadcn UI, Base UI, next-intl, next-themes, TanStack React Query, Tiptap rich-text editor, React Hook Form, and Zod. It unifies the entire media production lifecycle in one workspace: an interactive isometric newsroom overview with real-time KPIs, a multi-stage Kanban Central Desk for editorial approvals, live news wires and breaking tickers, news & opinion articles management, AI editorial tools (Arabic proofreader, diacritization, translation, SEO optimizer, and RAG assistant), a Commercial Studio for bookings and production, a Social Media Hub for scheduling and unified inbox, and Digital Newspaper issue publishing.",
      ar: "صالة التحرير (Newsroom) هي منظومة تشغيل وإدارة تحريرية شاملة للمؤسسات الإعلامية والصحفية، مبنية باستخدام Next.js 16 وReact 19 وTypeScript وTailwind CSS v4 وShadcn UI وBase UI وnext-intl وnext-themes وTanStack React Query ومحرر النصوص Tiptap وReact Hook Form وZod. تجمع المنصة دورة العمل الإعلامي بالكامل في مكان واحد: خريطة ثلاثية الأبعاد تفاعلية لصالة التحرير مع مؤشرات الأداء، الديسك المركزي بنظام كانبان لمتابعة المسودات والاعتماد والجدولة، وكالات الأنباء والتريند اللحظي، إدارة الأخبار ومقالات الرأي، أدوات ذكاء اصطناعي تحريرية (مصحح لغوي، تشكيل، ترجمة، تحسين SEO، ومساعد ذكي RAG)، ستوديو تجاري لإدارة الحجوزات والإنتاج، لوحة سوشيال ميديا موحدة للنشر وصندوق الوارد، وإدارة أعداد الجريدة الرقمية.",
    },
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Shadcn UI",
      "Base UI",
      "next-intl",
      "next-themes",
      "TanStack React Query",
      "Tiptap",
      "React Hook Form",
      "Zod",
      "Lucide React",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: false,
    demo: "https://news.target-group.org/ar/login",
    order: 4,
  },
  {
    slug: "al-omran-pharmacy",
    title: "Al Omran Pharmacy",
    titleAr: "صيدلية آل عمران",
    category: "freelance",
    year: "2026",
    description: {
      en: "A modern bilingual online pharmacy platform serving Suez with medicine & skincare catalogs, special offers, brand directories, prescription upload, medical insurance requests, branch locator, and order tracking.",
      ar: "منصة صيدلية إلكترونية حديثة ثنائية اللغة لخدمة مدينة السويس، تضم تصفح الأدوية ومنتجات العناية، العروض والبراندات، طلب صرف الروشتة الطبية أونلاين، طلبات التأمين الطبي، دليل الفروع، وتتبع الطلبات.",
    },
    longDescription: {
      en: "Al Omran Pharmacy (صيدلية آل عمران) is a full-featured bilingual (Arabic/English) pharmacy e-commerce web application built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Shadcn UI, Radix UI, next-intl, next-themes (Light/Dark), NextAuth v5, TanStack React Query, React Hook Form, and Zod. Designed for seamless local healthcare delivery in Suez, it features categorized medicine and daily-care browsing, special promotional offers, alphabetical brand filtering, online medical prescription upload for pharmacist review, medical insurance claim requests, medication reminders, interactive cart, wishlist, order tracking, Suez branch locator, and a private pharmacy management dashboard.",
      ar: "صيدلية آل عمران (Al Omran Pharmacy) هي منصة صيدلية وتجارة إلكترونية طبية متكاملة باللغتين العربية والإنجليزية، مبنية باستخدام Next.js 16 وReact 19 وTypeScript وTailwind CSS v4 وShadcn UI وRadix UI وnext-intl وnext-themes (وضع فاتح وداكن) وNextAuth v5 وTanStack React Query وReact Hook Form وZod. صُممت المنصة لتسهيل الرعاية الصيدلانية والتوصيل داخل مدينة السويس، وتشمل تصفح أقسام الأدوية والعناية بالبشرة والشعر والفيتامينات، العروض والتخفيضات، دليل البراندات بفلترة أبجدية، خدمة رفع الروشتة الطبية لمراجعتها من الصيدلي، طلبات التأمين الطبي، تذكيرات الأدوية، سلة التسوق والمفضلة وتتبع الطلبات، دليل الفروع، بالإضافة إلى لوحة تحكم خاصة لإدارة الصيدلية والطلبات.",
    },
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Shadcn UI",
      "Radix UI",
      "next-intl",
      "next-themes",
      "NextAuth v5",
      "TanStack React Query",
      "React Hook Form",
      "Zod",
      "Sonner",
      "Lucide React",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    privateDashboard: true,
    demo: "https://alomran-ph.vercel.app/ar",
    order: 5,
  },
  {
    slug: "school-management-system",
    title: "School Management System",
    category: "freelance",
    year: "2026",
    description: {
      en: "A modern bilingual Kuwait school management platform with a live analytics dashboard, attendance tracking, teacher & student administration, departments, grades, classes, and events.",
      ar: "نظام إدارة مدرسي حديث لدولة الكويت بلوحة تحكم وإحصائيات مباشرة، تتبع حضور المعلمين والمتعلمين، إدارة الأقسام والصفوف والفصول والفعاليات.",
    },
    longDescription: {
      en: "A full-stack school management system (School LMS) built with React 19, TypeScript, and Vite, newly redesigned with a refined dark-emerald interface and full Arabic/English support. Features include a live statistics dashboard, daily student and teacher attendance tracking, school profile management, teacher and student directories, academic departments, grades, classes, timetables, and department events. The system provides role-based access control for school managers, assistant principals, and teachers with quick demo login switching. Accepted by the Directorate of Education in Al-Jahra City, Kuwait.",
      ar: "نظام إدارة مدرسي متكامل مُبني بـ React 19 وTypeScript وVite بتصميم عصري داكن وهوية بصرية مخصصة لدولة الكويت مع دعم اللغتين العربية والإنجليزية. يشمل النظام لوحة تحكم وإحصائيات لحظية، تسجيل ومتابعة حضور وغياب المعلمين والمتعلمين يومياً، إدارة بيانات المدرسة، قوائم المعلمين والطلاب، الأقسام العلمية، الصفوف والفصول، الجداول الزمنية، وفعاليات الأقسام، مع صلاحيات حسب الدور (مدير المدرسة، المدير المساعد، المعلم). تم قبول المشروع من قبل مديرية التربية في منطقة الجهراء، الكويت.",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "TanStack React Query",
      "Formik",
      "Yup",
      "Axios",
      "React Router DOM",
      "Lucide React",
      "date-fns",
      "react-day-picker",
      "html2canvas-pro",
      "jspdf",
      "jspdf-autotable",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    testingCredentials: {
      en: "Manager: 28503151234567 / password: Admin123\nAssistant: 30206040400518 / password: Admin123\nTeacher (e.g. Ahmed): 30205040400518 / password: teacher123",
      ar: "المدير: 28503151234567 / كلمة المرور : Admin123\nالمساعد: 30206040400518 / كلمة المرور : Admin123\nالمعلم (مثلاً أحمد): 30205040400518 / كلمة المرور : teacher123",
    },
    demo: "https://schools-managment-system.vercel.app/",
    order: 6,
  },
  {
    slug: "medical-system",
    title: "Medical System",
    category: "freelance",
    year: "2026",
    description: {
      en: "A redesigned medical equipment showcase and admin management system featuring partner brands, best-seller carousels, detailed product brochures, a 4-step product wizard, and hero media management.",
      ar: "نظام طبي ومنصة عرض أجهزة ومعدات طبية بتصميم حديث، يضم عرض الشركات الشريكة والأكثر مبيعاً، تفاصيل وكتالوجات المنتجات، ولوحة تحكم متكاملة لإدارة المنتجات والشركات والبانر والمحتوى.",
    },
    longDescription: {
      en: "A full-stack medical equipment showcase and management platform built with Next.js, React, TypeScript, Tailwind CSS, and Shadcn UI. The public website features an interactive hero media slider, trusted healthcare partner showcases, best-seller product carousels, company-filtered product browsing, rich product detail views with galleries and brochures, and about/contact pages. The integrated admin dashboard provides live inventory stats, Hero Section media uploads (images & videos), a 4-step Product Wizard, partner company management, and editable About and Contact CMS pages.",
      ar: "منصة طبية متكاملة لعرض وإدارة الأجهزة والمعدات الطبية مبنية بـ Next.js وReact وTypeScript وTailwind CSS وShadcn UI. يضم الموقع العام سلايدر هيرو تفاعلي، عرضاً للشركات الشريكة، قسم المنتجات الأكثر مبيعاً، تصفح المنتجات بفلترة حسب الشركة مع صفحات تفاصيل غنية بالصور والكتالوجات، وصفحات عن الشركة والتواصل. وتوفر لوحة التحكم المدمجة إحصائيات فورية، إدارة صور وفيديوهات الهيرو، معالج إضافة منتجات من 4 خطوات، إدارة الشركات الشريكة، وتعديل محتوى صفحتي من نحن والتواصل.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    testingCredentials: {
      en: "Admin: admin@medical-system.com / Password: Admin_123",
      ar: "المدير: admin@medical-system.com / كلمة السر: Admin_123",
    },
    demo: "https://medical-systems.vercel.app/",
    dashboard: "https://medical-systems.vercel.app/dashboard",
    order: 7,
  },
  {
    slug: "exam-app",
    title: "Exam App",
    category: "personal",
    year: "2026",
    description: {
      en: "A comprehensive exam management system with role-based dashboards for managing diplomas, exams, questions, and audit logs.",
      ar: "نظام شامل لإدارة الامتحانات بلوحات تحكم حسب الصلاحيات لإدارة الدبلومات والامتحانات والأسئلة وسجلات التدقيق.",
    },
    longDescription: {
      en: "A Next.js 16 application built with React 19 and TypeScript for comprehensive exam management. Features role-based access control, diploma management, exam creation and administration, question banks, and detailed audit logging. Authentication is handled via NextAuth, data fetching with TanStack React Query, and form validation with Zod and React Hook Form. The UI is built with Tailwind CSS and Shadcn components for a modern, responsive experience.",
      ar: "تطبيق Next.js 16 مُبني بـ React 19 وTypeScript لإدارة الامتحانات بشكل شامل. يتميز بنظام صلاحيات حسب الدور، إدارة الدبلومات، إنشاء وإدارة الامتحانات، بنوك الأسئلة، وسجلات تدقيق مفصلة. تتم المصادقة عبر NextAuth، وجلب البيانات عبر TanStack React Query، والتحقق من النماذج بـ Zod وReact Hook Form. الواجهة مبنية بـ Tailwind CSS ومكوّنات Shadcn لتجربة عصرية ومتجاوبة.",
    },
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth",
      "TanStack React Query",
      "Zod",
      "React Hook Form",
      "Shadcn UI",
      "Axios",
    ],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    github: "https://github.com/ZiadElsayed01/Exam-App",
    demo: "https://exams-management-systems.vercel.app/",
    testingCredentials: {
      en: "Admin: Ziad / Password: Ziadelsayed_100\nUser: Ziad0 / Password: Ziadelsayed_100",
      ar: "المدير: Ziad / كلمة السر: Ziadelsayed_100\nالمستخدم: Ziad0 / كلمة السر: Ziadelsayed_100",
    },
    order: 8,
  },
  {
    slug: "mis",
    title: "MIS",
    category: "team",
    year: "2025",
    description: {
      en: "A Management Information System with a backend API and frontend application for educational institution management.",
      ar: "نظام معلومات إداري مع واجهة برمجة تطبيقات خلفية وتطبيق أمامي لإدارة المؤسسات التعليمية.",
    },
    longDescription: {
      en: "A full-stack Management Information System built with Node.js, TypeScript, Next.js, and React. The project uses Docker for containerization and bun for running scripts. Features include teacher management, subject registration, order processing, and comprehensive reporting. The backend provides a robust API while the frontend offers a modern, responsive user interface for managing educational operations efficiently.",
      ar: "نظام معلومات إداري متكامل مُبني بـ Node.js وTypeScript وNext.js وReact. يستخدم المشروع Docker للحاويات وbun لتشغيل السكريبتات. تشمل الميزات إدارة المعلمين، تسجيل المواد، معالجة الطلبات، وإعداد تقارير شاملة. توفر الواجهة الخلفية واجهة برمجة تطبيقات قوية بينما توفر الواجهة الأمامية واجهة مستخدم عصرية ومتجاوبة لإدارة العمليات التعليمية بكفاءة.",
    },
    technologies: ["Node.js", "TypeScript", "Next.js", "React", "Docker", "Docker Compose", "Bun"],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    github: "https://github.com/kofta999/grad-project",
    demo: "https://grad-project-mis.vercel.app/",
    testingCredentials: {
      en: "Admin: youssef.ali@example.com / Password: test123\nStudent: mohamed.ali@example.com / Password: test123",
      ar: "المدير: youssef.ali@example.com / كلمة السر: test123\nالطالب: mohamed.ali@example.com / كلمة السر: test123",
    },
    order: 9,
  },
  {
    slug: "fresh-cart",
    title: "FreshCart",
    category: "personal",
    year: "2026",
    description: {
      en: "A full-featured e-commerce platform with product catalog, shopping cart, order management, and user authentication.",
      ar: "منصة تجارة إلكترونية متكاملة مع كتالوج منتجات، سلة تسوق، إدارة الطلبات، ومصادقة المستخدمين.",
    },
    longDescription: {
      en: "A comprehensive e-commerce application built with Next.js 16, React 19, and TypeScript. Features include product browsing by categories, shopping cart functionality, order management, user registration and login, and a responsive modern UI. The platform is designed to provide a seamless shopping experience with fast performance and intuitive navigation. Built with Tailwind CSS and Shadcn UI for a clean, professional appearance.",
      ar: "تطبيق تجارة إلكترونية شامل مُبني بـ Next.js 16 وReact 19 وTypeScript. تشمل الميزات تصفح المنتجات حسب الفئات، وظيفة سلة التسوق، إدارة الطلبات، تسجيل المستخدمين وتسجيل الدخول، وواجهة مستخدم عصرية متجاوبة. المنصة مصممة لتوفير تجربة تسوق سلسة مع أداء سريع وتنقل بديهي. مُبني بـ Tailwind CSS وShadcn UI لمظهر نظيف واحترافي.",
    },
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Context API", "Axios"],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    testingCredentials: {
      en: "Email: ziadelsayed046@gmail.com / Password: Ziad100",
      ar: "البريد الإلكتروني: ziadelsayed046@gmail.com / كلمة السر: Ziad100",
    },
    github: "https://github.com/ZiadElsayed01/FreshCart",
    demo: "https://fresh-cart-route.vercel.app/",
    order: 10,
  },
  {
    slug: "elfaredaa",
    title: "Elfaredaa",
    category: "freelance",
    year: "2026",
    description: {
      en: "A modern business website showcasing services, company details, and contact information with a clean, professional design.",
      ar: "موقع أعمال حديث يعرض الخدمات وتفاصيل الشركة ومعلومات الاتصال بتصميم نظيف واحترافي.",
    },
    longDescription: {
      en: "A Next.js 16 business website built with React 19 and TypeScript. Features a responsive design with sections for home, about, services, details, and contact. The website uses Tailwind CSS for styling and follows modern web design principles to provide an excellent user experience. Built with performance and accessibility in mind, ensuring fast load times and easy navigation for all users.",
      ar: "موقع أعمال Next.js 16 مُبني بـ React 19 وTypeScript. يتميز بتصميم متجاوب مع أقسام للرئيسية، من نحن، الخدمات، التفاصيل، واتصل بنا. يستخدم الموقع Tailwind CSS للتنسيق ويتبع مبادئ تصميم الويب الحديثة لتوفير تجربة مستخدم ممتازة. مُبني مع مراعاة الأداء وإمكانية الوصول، مما يضمن أوقات تحميل سريعة وسهولة التنقل لجميع المستخدمين.",
    },
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    banner: "",
    dashboardImages: [],
    websiteImages: [],
    featured: true,
    github: "https://github.com/ZiadElsayed01/ElfareedaKW",
    demo: "https://elfareeda-kw.vercel.app/",
    order: 11,
  },
];

const skillGroups = [
  {
    id: "frontend",
    title: { en: "Frontend Technologies", ar: "تقنيات الواجهات الأمامية" },
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Vite",
      "TanStack Start",
      "API Integrations",
      "SEO",
      "Accessibility",
      "Performance Optimization",
      "Responsive Design",
      "RTL / LTR Localization",
    ],
    order: 0,
  },
  {
    id: "frameworks",
    title: { en: "Frameworks & Libraries", ar: "أُطر ومكتبات" },
    items: [
      "Redux Toolkit",
      "TanStack Query",
      "TanStack Router",
      "TanStack Table",
      "React Router",
      "Context API",
      "Axios",
      "React Hook Form",
      "Formik",
      "Zod",
      "Yup",
      "NextAuth",
      "next-intl",
      "React-i18next",
      "Tiptap",
      "CKEditor 5",
      "Recharts",
      "ApexCharts",
      "Swiper",
    ],
    order: 1,
  },
  {
    id: "styling",
    title: { en: "Styling, UI & Design", ar: "التنسيق وتصميم الواجهات" },
    items: [
      "Tailwind CSS",
      "Shadcn UI",
      "Radix UI",
      "Base UI",
      "Headless UI",
      "Bootstrap",
      "DaisyUI",
      "Material Tailwind",
      "Design Systems",
      "Figma",
      "Stitch",
      "Canva",
      "Framer Motion",
      "GSAP",
      "Motion.dev",
      "Lucide",
    ],
    order: 2,
  },
  {
    id: "ai-tools",
    title: { en: "AI & Productivity Tools", ar: "أدوات الذكاء الاصطناعي والإنتاجية" },
    items: [
      "Claude Code",
      "Claude Design",
      "Antigravity",
      "AI-Assisted Development",
      "Prompt Engineering",
      "MCP (Model Context Protocol)",
    ],
    order: 3,
  },
  {
    id: "backend",
    title: { en: "Backend, Version Control & Tools", ar: "الباك إند وإدارة الإصدارات والأدوات" },
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "REST APIs",
      "JWT Auth",
      "Google OAuth",
      "Git",
      "GitHub",
      "Vercel",
      "Docker",
      "Postman",
      "JIRA",
      "Slack",
      "Discord",
    ],
    order: 4,
  },
  {
    id: "soft",
    title: { en: "Soft Skills", ar: "المهارات الشخصية" },
    items: [
      "Team Collaboration",
      "Problem-Solving",
      "Communication",
      "Public Speaking",
      "Training & Coaching",
    ],
    order: 5,
  },
];

const experiences = [
  {
    id: "target-digital-solutions",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Target Digital Solutions",
    type: { en: "Full-time", ar: "دوام كامل" },
    period: { en: "August 2026 — Present", ar: "أغسطس 2026 — حتى الآن" },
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
    order: 0,
  },
  {
    id: "elevatetech",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Elevate Tech",
    type: { en: "Part-time", ar: "دوام جزئي" },
    period: { en: "February 2026 — August 2026", ar: "فبراير 2026 — أغسطس 2026" },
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
    order: 1,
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
    order: 2,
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
    order: 3,
  },
  {
    id: "route",
    role: { en: "Full Stack Developer Intern", ar: "متدرّب تطوير متكامل" },
    company: "Route Academy",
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
    order: 4,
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
    order: 5,
  },
];

async function seedAdmin(): Promise<void> {
  const email = ADMIN_EMAIL.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  await AdminModel.updateOne(
    { email },
    { $set: { email, passwordHash } },
    { upsert: true },
  ).exec();

  console.log(`Admin upserted: ${email}`);
}

async function main(): Promise<void> {
  if (!ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_PASSWORD in server/.env to a password of your own before seeding");
  }

  await connectDB();

  await seedAdmin();

  let insertedProjects = 0;
  for (const project of projects) {
    const { titleAr, ...rest } = project as typeof project & { titleAr?: string };
    const update: Record<string, unknown> = { $setOnInsert: rest };
    if (titleAr) {
      update.$set = { titleAr };
    }
    const result = await ProjectModel.updateOne({ slug: project.slug }, update, {
      upsert: true,
    }).exec();
    if (result.upsertedCount > 0) insertedProjects += 1;
  }
  console.log(
    insertedProjects > 0
      ? `Seeded ${insertedProjects} new project(s)`
      : `All ${projects.length} seed projects already exist, skipping`,
  );

  const skillCount = await SkillGroupModel.countDocuments().exec();
  if (skillCount === 0) {
    await SkillGroupModel.insertMany(skillGroups);
    console.log(`Seeded ${skillGroups.length} skill groups`);
  } else {
    console.log(`Skill groups collection is not empty (${skillCount} docs), skipping`);
  }

  const experienceCount = await ExperienceModel.countDocuments().exec();
  if (experienceCount === 0) {
    await ExperienceModel.insertMany(experiences);
    console.log(`Seeded ${experiences.length} experiences`);
  } else {
    console.log(`Experience collection is not empty (${experienceCount} docs), skipping`);
  }

  await mongoose.disconnect();
  console.log("Done. Disconnected from MongoDB.");
}

main().catch(async (error) => {
  console.error("Seed failed:", error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});

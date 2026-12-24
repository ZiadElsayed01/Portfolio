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
    slug: "school-management-system",
    title: "School Management System",
    year: "2026",
    description: {
      en: "A comprehensive school management system with attendance tracking, grade management, teacher administration, and department organization features.",
      ar: "نظام إدارة مدرسي شامل مع تتبع الحضور، إدارة الدرجات، إدارة المعلمين، وتنظيم الأقسام.",
    },
    longDescription: {
      en: "A full-stack school management system built with React 19, TypeScript, and Vite. Features include student attendance tracking, grade management, teacher administration, department organization, class management, and event scheduling. The system provides role-based access control for managers, assistants, and teachers. Built with modern web technologies including Tailwind CSS, Radix UI components, TanStack React Query for data fetching, Formik and Yup for form validation, and React Router DOM for navigation. The project was accepted by the Directorate of Education in Al-Jahra City, Kuwait.",
      ar: "نظام إدارة مدرسي متكامل مُبني بـ React 19 وTypeScript وVite. تشمل الميزات تتبع حضور الطلاب، إدارة الدرجات، إدارة المعلمين، تنظيم الأقسام، إدارة الفصول، وجدولة الأحداث. يوفر النظام صلاحيات حسب الدور للمديرين والمساعدين والمعلمين. مُبني بتقنيات الويب الحديثة بما في ذلك Tailwind CSS، مكوّنات Radix UI، TanStack React Query لجلب البيانات، Formik وYup للتحقق من النماذج، وReact Router DOM للتنقل. تم قبول المشروع من قبل مديرية التربية في منطقة الجهراء، الكويت.",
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
    order: 0,
  },
  {
    slug: "medical-system",
    title: "Medical System",
    year: "2026",
    description: {
      en: "A comprehensive medical management system with company management, product catalog, and contact management features.",
      ar: "نظام طبي شامل مع إدارة الشركات، كتالوج المنتجات، وميزات إدارة الاتصال.",
    },
    longDescription: {
      en: "A full-stack medical management system built with Next.js, React, and TypeScript. Features include company management, product catalog with detailed views, contact management, and a comprehensive dashboard for administrators. The system provides role-based access control, allowing different users to manage various aspects of the medical system. Built with modern web technologies for optimal performance and user experience.",
      ar: "نظام طبي متكامل مُبني بـ Next.js وReact وTypeScript. تشمل الميزات إدارة الشركات، كتالوج المنتجات مع عرض تفصيلي، إدارة الاتصال، ولوحة تحكم شاملة للمسؤولين. يوفر النظام صلاحيات حسب الدور، مما يسمح للمستخدمين المختلفين بإدارة جوانب مختلفة من النظام الطبي. مُبني بتقنيات الويب الحديثة للأداء الأمثل وتجربة المستخدم.",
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
    order: 1,
  },
  {
    slug: "exam-app",
    title: "Exam App",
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
    order: 2,
  },
  {
    slug: "mis",
    title: "MIS",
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
    order: 3,
  },
  {
    slug: "fresh-cart",
    title: "FreshCart",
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
    order: 4,
  },
  {
    slug: "elfaredaa",
    title: "Elfaredaa",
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
    order: 5,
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
      "API Integrations",
      "SEO",
      "Accessibility",
      "Performance Optimization",
      "Responsive Design",
    ],
    order: 0,
  },
  {
    id: "frameworks",
    title: { en: "Frameworks & Libraries", ar: "أُطر ومكتبات" },
    items: [
      "Axios",
      "Tanstack Query",
      "React Router",
      "Context API",
      "React Hook Form",
      "Formik",
      "Yup",
      "Zod",
      "NextAuth",
      "NextIntl",
      "React-i18next",
    ],
    order: 1,
  },
  {
    id: "styling",
    title: { en: "Styling & UI", ar: "التنسيق وواجهة المستخدم" },
    items: ["Tailwind CSS", "Bootstrap", "Shadcn UI", "Figma", "Canva", "Motion.dev", "Lucide"],
    order: 2,
  },
  {
    id: "version-control",
    title: { en: "Version Control", ar: "إدارة الإصدارات" },
    items: ["Git", "GitHub"],
    order: 3,
  },
  {
    id: "backend",
    title: { en: "Backend & Tools", ar: "الواجهة الخلفية والأدوات" },
    items: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "JIRA", "Slack", "Discord"],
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
    id: "elevatetech",
    role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
    company: "Elevate Tech",
    type: { en: "Part-time", ar: "دوام جزئي" },
    period: { en: "February 2026 — Present", ar: "فبراير 2026 — حتى الآن" },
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
    order: 0,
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
    order: 1,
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
    order: 2,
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
    order: 3,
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
    order: 4,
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

  const projectCount = await ProjectModel.countDocuments().exec();
  if (projectCount === 0) {
    await ProjectModel.insertMany(projects);
    console.log(`Seeded ${projects.length} projects`);
  } else {
    console.log(`Projects collection is not empty (${projectCount} docs), skipping`);
  }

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

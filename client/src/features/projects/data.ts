import type { ProjectCategory } from "@/lib/api/types";
import type { Locale, Localized } from "@/lib/i18n/dictionaries";
import examAppBanner from "@/assets/Projects/exam-app/Website/Diplomas.webp";
import examAppDashboard from "@/assets/Projects/exam-app/Website/Login.webp";
import examAppQuestions from "@/assets/Projects/exam-app/Website/Questions.webp";
import examAppAnswers from "@/assets/Projects/exam-app/Website/Answers.webp";
import examAppAccount from "@/assets/Projects/exam-app/Website/Account.webp";
import examAppAudit from "@/assets/Projects/exam-app/Dashboard/Audit.webp";
import examAppAddDiplomas from "@/assets/Projects/exam-app/Dashboard/AddDiplomas.webp";
import examAppDiplomas from "@/assets/Projects/exam-app/Dashboard/Diplomas.webp";
import examAppExam from "@/assets/Projects/exam-app/Dashboard/Exam.webp";
import examAppLog from "@/assets/Projects/exam-app/Dashboard/Log.webp";
import examAppDashboardQuestions from "@/assets/Projects/exam-app/Dashboard/Questions.webp";
import examAppExams from "@/assets/Projects/exam-app/Website/Exams.webp";
import misBanner from "@/assets/Projects/MIS/Website/Bannar.webp";
import misHome from "@/assets/Projects/MIS/Website/Home.webp";
import misAbout from "@/assets/Projects/MIS/Website/About.webp";
import misRegister from "@/assets/Projects/MIS/Website/Register.webp";
import misWebsite1 from "@/assets/Projects/MIS/Website/website1.webp";
import misWebsite2 from "@/assets/Projects/MIS/Website/website2.webp";
import misNewTeacher from "@/assets/Projects/MIS/Dashboard/NewTeacher.webp";
import misOrders from "@/assets/Projects/MIS/Dashboard/Orders.webp";
import misRegisterSubjects from "@/assets/Projects/MIS/Dashboard/RegisterSubjects.webp";
import misRegisterSubjects2 from "@/assets/Projects/MIS/Dashboard/RegisterSubjects2.webp";
import misReports from "@/assets/Projects/MIS/Dashboard/Reports.webp";
import misTeacher from "@/assets/Projects/MIS/Dashboard/Teaacher.webp";
import elfaredaaBanner from "@/assets/Projects/elfaredaa/Website/Bannar.webp";
import elfaredaaHome from "@/assets/Projects/elfaredaa/Website/Home.webp";
import elfaredaaAbout from "@/assets/Projects/elfaredaa/Website/About.webp";
import elfaredaaServices from "@/assets/Projects/elfaredaa/Website/Services.webp";
import elfaredaaDetails from "@/assets/Projects/elfaredaa/Website/Details.webp";
import elfaredaaContact from "@/assets/Projects/elfaredaa/Website/Contact.webp";
import freshCartBanner from "@/assets/Projects/fresh-cart/Website/Bannar.webp";
import freshCartHome from "@/assets/Projects/fresh-cart/Website/Home.webp";
import freshCartCategories from "@/assets/Projects/fresh-cart/Website/Categories.webp";
import freshCartProducts from "@/assets/Projects/fresh-cart/Website/Products.webp";
import freshCartCart from "@/assets/Projects/fresh-cart/Website/Cart.webp";
import freshCartOrders from "@/assets/Projects/fresh-cart/Website/Orders.webp";
import freshCartLogin from "@/assets/Projects/fresh-cart/Website/Login.webp";
import freshCartRegister from "@/assets/Projects/fresh-cart/Website/Register.webp";
import medicalSystemBanner from "@/assets/Projects/medical-system/Website/Bannar.webp";
import medicalSystemHomeFeatured from "@/assets/Projects/medical-system/Website/HomeFeatured.webp";
import medicalSystemAbout from "@/assets/Projects/medical-system/Website/About.webp";
import medicalSystemContact from "@/assets/Projects/medical-system/Website/Contact.webp";
import medicalSystemProductDetails from "@/assets/Projects/medical-system/Website/ProductDetials.webp";
import medicalSystemProducts from "@/assets/Projects/medical-system/Website/Products.webp";
import medicalSystemDashboardHome from "@/assets/Projects/medical-system/Dashboard/DashboardHome.webp";
import medicalSystemDashboardCompany from "@/assets/Projects/medical-system/Dashboard/DashboardCompany.webp";
import medicalSystemDashboardContact from "@/assets/Projects/medical-system/Dashboard/DashboardContact.webp";
import medicalSystemDashboardAbout from "@/assets/Projects/medical-system/Dashboard/Dashboard_about.webp";
import medicalSystemDashboardProducts from "@/assets/Projects/medical-system/Dashboard/DashboardProducts.webp";
import medicalSystemDashboardAddProduct from "@/assets/Projects/medical-system/Dashboard/DashboardAddProduct.webp";
import medicalSystemDashboardAddCompany from "@/assets/Projects/medical-system/Dashboard/DashboardADD Company.webp";
import smsBanner from "@/assets/Projects/SMS/Dashborad/Bannar.webp";
import smsLogin from "@/assets/Projects/SMS/Dashborad/Login.webp";
import smsClasses from "@/assets/Projects/SMS/Dashborad/Classed.webp";
import smsDepartments from "@/assets/Projects/SMS/Dashborad/Departments.webp";
import smsEvents from "@/assets/Projects/SMS/Dashborad/Events.webp";
import smsGrades from "@/assets/Projects/SMS/Dashborad/Grades.webp";
import smsRecordAttendance from "@/assets/Projects/SMS/Dashborad/RecordAttendance.webp";
import smsStudentsAttendance from "@/assets/Projects/SMS/Dashborad/StudentsAttendance.webp";
import smsStudentsList from "@/assets/Projects/SMS/Dashborad/StudentsLinst.webp";
import smsTeacher from "@/assets/Projects/SMS/Dashborad/Teacher.webp";
import smsTeacherInfo from "@/assets/Projects/SMS/Dashborad/TeacherInfo.webp";
import smsUpdateSchool from "@/assets/Projects/SMS/Dashborad/UpdateSchool.webp";
import vetPenHome from "@/assets/Projects/vet-pen/Website/Home.webp";
import vetPenNews from "@/assets/Projects/vet-pen/Website/News.webp";
import vetPenCommodity from "@/assets/Projects/vet-pen/Website/Commodity.webp";
import vetPenPoultryLivestock from "@/assets/Projects/vet-pen/Website/PoultryLivestock.webp";
import vetPenBanks from "@/assets/Projects/vet-pen/Website/Banks.webp";
import vetPenCompanyDirectory from "@/assets/Projects/vet-pen/Website/CompanyDirectory.webp";
import vetPenAnimalHealthMarket from "@/assets/Projects/vet-pen/Website/AnimalHealthMarket.webp";
import vetPenVeterinaryJobs from "@/assets/Projects/vet-pen/Website/VeterinaryJobs.webp";
import vetPenShipMovement from "@/assets/Projects/vet-pen/Website/ShipMovement.webp";
import vetPenVetArticles from "@/assets/Projects/vet-pen/Website/VetArticles.webp";
import sabortkHome from "@/assets/Projects/sabortk/Website/Home.webp";
import sabortkStore from "@/assets/Projects/sabortk/Website/SabortkStore.webp";
import sabortkTeacherStore from "@/assets/Projects/sabortk/Website/TeacherStore.webp";
import sabortkBuyLessonCodes from "@/assets/Projects/sabortk/Website/BuyLessonCodes.webp";
import sabortkCommunity from "@/assets/Projects/sabortk/Website/Community.webp";
import sabortkHowItWorks from "@/assets/Projects/sabortk/Website/HowItWorks.webp";
import sabortkAbout from "@/assets/Projects/sabortk/Website/About.webp";
import sabortkFaq from "@/assets/Projects/sabortk/Website/FAQ.webp";
import sabortkCareers from "@/assets/Projects/sabortk/Website/Careers.webp";
import sabortkContact from "@/assets/Projects/sabortk/Website/Contact.webp";
import bisHome from "@/assets/Projects/business-index-sentiments/Website/Home.webp";
import bisCourses from "@/assets/Projects/business-index-sentiments/Website/Courses.webp";
import bisInstructors from "@/assets/Projects/business-index-sentiments/Website/Instructors.webp";
import bisMembership from "@/assets/Projects/business-index-sentiments/Website/Membership.webp";
import bisStore from "@/assets/Projects/business-index-sentiments/Website/Store.webp";
import bisEvents from "@/assets/Projects/business-index-sentiments/Website/Events.webp";
import bisBlogs from "@/assets/Projects/business-index-sentiments/Website/Blogs.webp";
import bisJobBank from "@/assets/Projects/business-index-sentiments/Website/JobBank.webp";
import bisTeamTraining from "@/assets/Projects/business-index-sentiments/Website/TeamTraining.webp";
import bisAbout from "@/assets/Projects/business-index-sentiments/Website/About.webp";
import targetHome from "@/assets/Projects/target-digital-solutions/Website/Home.webp";
import targetHomeEnglish from "@/assets/Projects/target-digital-solutions/Website/HomeEnglish.webp";
import targetHomeShowcase from "@/assets/Projects/target-digital-solutions/Website/HomeShowcase.webp";
import targetAbout from "@/assets/Projects/target-digital-solutions/Website/About.webp";
import targetServices from "@/assets/Projects/target-digital-solutions/Website/Services.webp";
import targetSolutions from "@/assets/Projects/target-digital-solutions/Website/Solutions.webp";
import targetClients from "@/assets/Projects/target-digital-solutions/Website/Clients.webp";
import targetCareers from "@/assets/Projects/target-digital-solutions/Website/Careers.webp";
import targetFaq from "@/assets/Projects/target-digital-solutions/Website/FAQ.webp";
import targetContact from "@/assets/Projects/target-digital-solutions/Website/Contact.webp";
import newsroomAnalytics from "@/assets/Projects/newsroom/Dashboard/Analytics.webp";
import newsroomLogin from "@/assets/Projects/newsroom/Dashboard/Login.webp";
import newsroomDesk from "@/assets/Projects/newsroom/Dashboard/NewsroomDesk.webp";
import newsroomWires from "@/assets/Projects/newsroom/Dashboard/NewsroomWires.webp";
import newsroomNews from "@/assets/Projects/newsroom/Dashboard/News.webp";
import newsroomArticles from "@/assets/Projects/newsroom/Dashboard/Articles.webp";
import newsroomAiStudio from "@/assets/Projects/newsroom/Dashboard/AIStudio.webp";
import newsroomCommercialStudio from "@/assets/Projects/newsroom/Dashboard/CommercialStudio.webp";
import newsroomSocialHub from "@/assets/Projects/newsroom/Dashboard/SocialHub.webp";
import newsroomNewspaper from "@/assets/Projects/newsroom/Dashboard/Newspaper.webp";
import alOmranHome from "@/assets/Projects/al-omran-pharmacy/Website/Home.webp";
import alOmranCategories from "@/assets/Projects/al-omran-pharmacy/Website/Categories.webp";
import alOmranOffers from "@/assets/Projects/al-omran-pharmacy/Website/Offers.webp";
import alOmranBrands from "@/assets/Projects/al-omran-pharmacy/Website/Brands.webp";
import alOmranServices from "@/assets/Projects/al-omran-pharmacy/Website/Services.webp";
import alOmranPrescription from "@/assets/Projects/al-omran-pharmacy/Website/Prescription.webp";
import alOmranBranches from "@/assets/Projects/al-omran-pharmacy/Website/Branches.webp";
import alOmranAbout from "@/assets/Projects/al-omran-pharmacy/Website/About.webp";
import alOmranFaq from "@/assets/Projects/al-omran-pharmacy/Website/FAQ.webp";
import alOmranContact from "@/assets/Projects/al-omran-pharmacy/Website/Contact.webp";

export type Project = {
  slug: string;
  title: string;
  titleAr?: string;
  category?: ProjectCategory;
  year: string;
  description: Localized;
  longDescription: Localized;
  technologies: string[];
  banner: string;
  dashboardImages?: string[];
  websiteImages?: string[];
  demo?: string;
  dashboard?: string;
  github?: string;
  featured?: boolean;
  privateDashboard?: boolean;
  testingCredentials?: Localized;
  order?: number;
  /** When the project was last edited. The bundled copies have no date. */
  updatedAt?: string;
};

export const projects: Project[] = [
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
    banner: vetPenHome,
    websiteImages: [
      vetPenHome,
      vetPenNews,
      vetPenCommodity,
      vetPenPoultryLivestock,
      vetPenBanks,
      vetPenCompanyDirectory,
      vetPenAnimalHealthMarket,
      vetPenVeterinaryJobs,
      vetPenShipMovement,
      vetPenVetArticles,
    ],
    featured: true,
    privateDashboard: true,
    demo: "https://www.vet-pen.com/",
  },
  {
    slug: "sabortk",
    title: "Sabortk",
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
    banner: sabortkHome,
    websiteImages: [
      sabortkHome,
      sabortkStore,
      sabortkTeacherStore,
      sabortkBuyLessonCodes,
      sabortkCommunity,
      sabortkHowItWorks,
      sabortkAbout,
      sabortkFaq,
      sabortkCareers,
      sabortkContact,
    ],
    featured: true,
    privateDashboard: true,
    demo: "https://www.sabortk.com/ar",
  },
  {
    slug: "business-index-sentiments",
    title: "Business Index Sentiments",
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
    banner: bisHome,
    websiteImages: [
      bisHome,
      bisCourses,
      bisInstructors,
      bisMembership,
      bisStore,
      bisEvents,
      bisBlogs,
      bisJobBank,
      bisTeamTraining,
      bisAbout,
    ],
    featured: true,
    privateDashboard: true,
    demo: "https://www.businessindexsentiments.com/",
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
    banner: targetHome,
    websiteImages: [
      targetHome,
      targetHomeEnglish,
      targetHomeShowcase,
      targetAbout,
      targetServices,
      targetSolutions,
      targetClients,
      targetCareers,
      targetFaq,
      targetContact,
    ],
    featured: true,
    privateDashboard: true,
    demo: "https://tech.target-group.org/ar",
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
    banner: newsroomAnalytics,
    dashboardImages: [
      newsroomAnalytics,
      newsroomLogin,
      newsroomDesk,
      newsroomWires,
      newsroomNews,
      newsroomArticles,
      newsroomAiStudio,
      newsroomCommercialStudio,
      newsroomSocialHub,
      newsroomNewspaper,
    ],
    featured: true,
    privateDashboard: false,
    demo: "https://news.target-group.org/ar/login",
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
    banner: alOmranHome,
    websiteImages: [
      alOmranHome,
      alOmranCategories,
      alOmranOffers,
      alOmranBrands,
      alOmranServices,
      alOmranPrescription,
      alOmranBranches,
      alOmranAbout,
      alOmranFaq,
      alOmranContact,
    ],
    featured: true,
    privateDashboard: true,
    demo: "https://alomran-ph.vercel.app/ar",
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
    banner: smsBanner,
    dashboardImages: [
      smsBanner,
      smsLogin,
      smsUpdateSchool,
      smsTeacher,
      smsTeacherInfo,
      smsStudentsList,
      smsStudentsAttendance,
      smsRecordAttendance,
      smsDepartments,
      smsGrades,
      smsClasses,
      smsEvents,
    ],
    featured: true,
    testingCredentials: {
      en: "Manager: 28503151234567 / password: Admin123\nAssistant: 30206040400518 / password: Admin123\nTeacher (e.g. Ahmed): 30205040400518 / password: teacher123",
      ar: "المدير: 28503151234567 / كلمة المرور : Admin123\nالمساعد: 30206040400518 / كلمة المرور : Admin123\nالمعلم (مثلاً أحمد): 30205040400518 / كلمة المرور : teacher123",
    },
    demo: "https://schools-managment-system.vercel.app/",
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
    banner: medicalSystemBanner,
    dashboardImages: [
      medicalSystemDashboardHome,
      medicalSystemDashboardProducts,
      medicalSystemDashboardAddProduct,
      medicalSystemDashboardCompany,
      medicalSystemDashboardAddCompany,
      medicalSystemDashboardContact,
      medicalSystemDashboardAbout,
    ],
    websiteImages: [
      medicalSystemBanner,
      medicalSystemHomeFeatured,
      medicalSystemProducts,
      medicalSystemProductDetails,
      medicalSystemAbout,
      medicalSystemContact,
    ],
    featured: true,
    demo: "https://medical-systems.vercel.app/",
    dashboard: "https://medical-systems.vercel.app/dashboard",
    testingCredentials: {
      en: "Admin: admin@medical-system.com / Password: Admin_123",
      ar: "المدير: admin@medical-system.com / كلمة السر: Admin_123",
    },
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
    banner: examAppBanner,
    dashboardImages: [
      examAppAudit,
      examAppLog,
      examAppDiplomas,
      examAppAddDiplomas,
      examAppExam,
      examAppDashboardQuestions,
    ],
    websiteImages: [
      examAppDashboard,
      examAppBanner,
      examAppExams,
      examAppQuestions,
      examAppAnswers,
      examAppAccount,
    ],
    featured: true,
    github: "https://github.com/ZiadElsayed01/Exam-App",
    demo: "https://exams-management-systems.vercel.app/",
    testingCredentials: {
      en: "Admin: Ziad / Password: Ziadelsayed_100\nUser: Ziad0 / Password: Ziadelsayed_100",
      ar: "المدير: Ziad / كلمة السر: Ziadelsayed_100\nالمستخدم: Ziad0 / كلمة السر: Ziadelsayed_100",
    },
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
    testingCredentials: {
      en: "Admin: youssef.ali@example.com / Password: test123\nStudent: mohamed.ali@example.com / Password: test123",
      ar: "المدير: youssef.ali@example.com / كلمة السر: test123\nالطالب: mohamed.ali@example.com / كلمة السر: test123",
    },
    technologies: ["Node.js", "TypeScript", "Next.js", "React", "Docker", "Docker Compose", "Bun"],
    banner: misBanner,
    dashboardImages: [
      misNewTeacher,
      misOrders,
      misRegisterSubjects,
      misRegisterSubjects2,
      misReports,
      misTeacher,
    ],
    websiteImages: [misHome, misBanner, misAbout, misRegister, misWebsite1, misWebsite2],
    featured: true,
    github: "https://github.com/kofta999/grad-project",
    demo: "https://grad-project-mis.vercel.app/",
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
    banner: freshCartBanner,
    websiteImages: [
      freshCartLogin,
      freshCartRegister,
      freshCartProducts,
      freshCartCart,
      freshCartHome,
      freshCartCategories,
      freshCartOrders,
    ],
    featured: true,
    testingCredentials: {
      en: "Email: ziadelsayed046@gmail.com / Password: Ziad100",
      ar: "البريد الإلكتروني: ziadelsayed046@gmail.com / كلمة السر: Ziad100",
    },
    github: "https://github.com/ZiadElsayed01/FreshCart",
    demo: "https://fresh-cart-route.vercel.app/",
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
    banner: elfaredaaBanner,
    websiteImages: [
      elfaredaaBanner,
      elfaredaaHome,
      elfaredaaAbout,
      elfaredaaServices,
      elfaredaaDetails,
      elfaredaaContact,
    ],
    featured: true,
    github: "https://github.com/ZiadElsayed01/ElfareedaKW",
    demo: "https://elfareeda-kw.vercel.app/",
  },
];

export function getProjectTitle(
  project: Pick<Project, "title" | "titleAr">,
  locale: Locale,
): string {
  return locale === "ar" && project.titleAr ? project.titleAr : project.title;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);

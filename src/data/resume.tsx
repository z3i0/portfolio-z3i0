import { Icons } from "@/components/icons";
import {
  HomeIcon,
  Network,
  ShieldCheck,
  Database,
  Radio,
} from "lucide-react";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Docker } from "@/components/ui/svgs/docker";
import { Rust } from "@/components/ui/svgs/rust";
import { Vite } from "@/components/ui/svgs/vite";
import { Nginx } from "@/components/ui/svgs/nginx";
import { Vercel } from "@/components/ui/svgs/vercel";
import { Nestjs } from "@/components/ui/svgs/nestjs";
import { Express } from "@/components/ui/svgs/express";
import { Inertia } from "@/components/ui/svgs/inertia";
import { Shadcnui } from "@/components/ui/svgs/shadcnui";
import { Framer } from "@/components/ui/svgs/framer";
import { Tauri } from "@/components/ui/svgs/tauri";
import { Qt } from "@/components/ui/svgs/qt";
import { Webrtc } from "@/components/ui/svgs/webrtc";
import { Ffmpeg } from "@/components/ui/svgs/ffmpeg";
import { Discord } from "@/components/ui/svgs/discord";
import { Sqlite } from "@/components/ui/svgs/sqlite";
import { Pnpm } from "@/components/ui/svgs/pnpm";
import { Pm2 } from "@/components/ui/svgs/pm2";
import { Php } from "@/components/ui/svgs/php";
import { Laravel } from "@/components/ui/svgs/laravel";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Django } from "@/components/ui/svgs/django";
import { Javascript } from "@/components/ui/svgs/javascript";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Vue } from "@/components/ui/svgs/vue";
import { Html5 } from "@/components/ui/svgs/html5";
import { Css3 } from "@/components/ui/svgs/css3";
import { Bootstrap } from "@/components/ui/svgs/bootstrap";
import { Mysql } from "@/components/ui/svgs/mysql";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Mongodb } from "@/components/ui/svgs/mongodb";
import { Redis } from "@/components/ui/svgs/redis";
import { Git } from "@/components/ui/svgs/git";
import { Postman } from "@/components/ui/svgs/postman";
import { Composer } from "@/components/ui/svgs/composer";
import { Linux } from "@/components/ui/svgs/linux";

export const DATA = {
  name: "Ziad Hany",
  initials: "ZH",
  url: "https://dillion.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  githubUsername: "z3i0",
  description:
    "Software engineer and innovator passionate about modern technology and developing impactful technical solutions.",
  summary:
    "I’m a full-stack developer and [BIS student](/#education) passionate about [building modern web applications](/#projects) and turning ideas into real-world products. I enjoy working across both [frontend and backend development](/#skills), exploring new technologies, and constantly improving my skills. I’m always looking for [opportunities to learn and build](/#contact) while tackling [challenging projects](/#projects) that push me to grow.",
  avatarUrl: "/me.webp",
  skills: [
    // Backend & Systems
    { name: "TypeScript", category: "Backend", icon: Typescript },
    { name: "PHP", category: "Backend", icon: Php },
    { name: "Laravel", category: "Backend", icon: Laravel },
    { name: "NestJS", category: "Backend", icon: Nestjs },
    { name: "Node.js", category: "Backend", icon: Nodejs },
    { name: "Express", category: "Backend", icon: Express },
    { name: "Python", category: "Backend", icon: Python },
    { name: "Django", category: "Backend", icon: Django },
    { name: "Rust", category: "Backend", icon: Rust },

    // Frontend
    { name: "Next.js", category: "Frontend", icon: Icons.nextjs },
    { name: "React", category: "Frontend", icon: ReactLight },
    { name: "Vue.js", category: "Frontend", icon: Vue },
    { name: "JavaScript", category: "Frontend", icon: Javascript },
    { name: "Tailwind CSS", category: "Frontend", icon: Icons.tailwindcss },
    { name: "shadcn/ui", category: "Frontend", icon: Shadcnui },
    { name: "Framer Motion", category: "Frontend", icon: Framer },
    { name: "Zustand", category: "Frontend", icon: Database },
    { name: "Inertia.js", category: "Frontend", icon: Inertia },
    { name: "Vite", category: "Frontend", icon: Vite },
    { name: "HTML5", category: "Frontend", icon: Html5 },
    { name: "CSS3", category: "Frontend", icon: Css3 },

    // Desktop & Automation
    { name: "Tauri", category: "Desktop & Automation", icon: Tauri },
    { name: "PySide6", category: "Desktop & Automation", icon: Qt },
    { name: "FFmpeg", category: "Desktop & Automation", icon: Ffmpeg },
    { name: "Discord.js", category: "Desktop & Automation", icon: Discord },
    { name: "WebRTC", category: "Desktop & Automation", icon: Webrtc },

    // Databases
    { name: "PostgreSQL", category: "Databases", icon: Postgresql },
    { name: "MySQL", category: "Databases", icon: Mysql },
    { name: "SQLite", category: "Databases", icon: Sqlite },
    { name: "MongoDB", category: "Databases", icon: Mongodb },
    { name: "Redis", category: "Databases", icon: Redis },

    // APIs & Auth
    { name: "REST APIs", category: "APIs & Auth", icon: Network },
    { name: "WebSockets", category: "APIs & Auth", icon: Radio },
    { name: "JWT Auth", category: "APIs & Auth", icon: ShieldCheck },

    // Tools & DevOps
    { name: "Docker", category: "Tools & DevOps", icon: Docker },
    { name: "Git", category: "Tools & DevOps", icon: Git },
    { name: "GitHub", category: "Tools & DevOps", icon: Icons.github },
    { name: "Linux", category: "Tools & DevOps", icon: Linux },
    { name: "Nginx", category: "Tools & DevOps", icon: Nginx },
    { name: "Vercel", category: "Tools & DevOps", icon: Vercel },
    { name: "PM2", category: "Tools & DevOps", icon: Pm2 },
    { name: "pnpm", category: "Tools & DevOps", icon: Pnpm },
    { name: "Postman", category: "Tools & DevOps", icon: Postman },
    { name: "Composer", category: "Tools & DevOps", icon: Composer },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "zedohany@outlook.com",
    tel: "+201205210034",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://dub.sh/z3i0-github",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/z3i0-linkedin",
        icon: Icons.linkedin,

        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/zedohany/",
        icon: Icons.instagram,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:zedohany@outlook.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Hadith El Madina",
      href: "https://hadithelmadina.com/",
      badges: [],
      location: "On-site",
      title: "E-Commerce & Digital Marketing Specialist",
      logoUrl: "/hadithelmadina-logo.png",
      start: "Nov 2026",
      end: "Present",
      description:
        "• Managing online sales channels, marketplace listings, and the official e-commerce storefront (hadithelmadina.com).\n• Planning and executing digital marketing campaigns to drive traffic, boost conversions, and expand online customer reach.\n• Overseeing product catalog presentation, pricing updates, and order fulfillment workflows across online platforms.",
    },
    {
      company: "Freelance (ERP System Company)",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Freelance ERP System Developer",
      logoUrl: "",
      start: "Jan 2026",
      end: "Present",
      description:
        "• Engineered and deployed custom ERP features using Laravel and Python, expanding core operational capabilities.\n• Boosted client revenue by 10% through UI/UX optimizations and streamlined checkout/inventory workflows.\n• Managed the end-to-end lifecycle from technical requirements gathering to remote deployment and maintenance.",
    },
    {
      company: "3D Printing Company",
      href: "#",
      badges: [],
      location: "On-site",
      title: "Operations Manager",
      logoUrl: "/orek.png",
      start: "Oct 2025",
      end: "Oct 2026",
      description:
        "• Managed daily production workflows and operational logistics, ensuring high-quality output and on-time delivery.\n• Coordinated cross-functional teams and internal communications, developing strong organizational and client-facing processes.\n• Streamlined operations and integrated modern technical solutions to enhance overall workflow efficiency.",
    },
    {
      company: "Laravel Edu",
      href: "#",
      badges: [],
      location: "Egypt",
      title: "Full Stack Web Developer",
      logoUrl: "",
      start: "2022",
      end: "2023",
      description:
        "• Contributed to building an Egyptian educational platform from scratch using Laravel, PHP, and modern web tools.\n• Developed end-to-end features including course management, student dashboards, authentication, and payment workflows.\n• Designed robust database schemas and RESTful APIs to ensure a seamless interactive learning experience.",
    },
  ],
  education: [
    {
      school: "Cairo Higher Institute",
      href: "https://chi-eg.net/",
      degree: "Bachelor's Degree in Business Information Systems (BIS)",
      logoUrl: "/chi.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "High School",
      href: "#",
      degree: "General Secondary Certificate",
      logoUrl: "",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "NASA Space Apps Giza",
      href: "https://spaceappsgiza.org/",
      dates: "November 2026",
      active: true,
      description:
        "The official local platform for the NASA Space Apps Challenge in Giza, Egypt. Features bilingual (Arabic/English) support, an interactive challenge archive, mission timeline, and community portal for hackathon participants.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "next-intl",
        "SWR",
      ],
      links: [
        {
          type: "Website",
          href: "https://spaceappsgiza.org/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/spaceappsgiza.png",
      video: "",
    },
    {
      title: "ERP Plan",
      href: "https://erpplan.xyz/",
      dates: "2026",
      active: true,
      description:
        "An integrated cloud ERP platform for managing sales, POS, inventory, accounting, e-invoicing, and business operations from one place, featuring a bilingual (Arabic/English) interface and multi-tier subscription plans.",
      technologies: [
        "Laravel",
        "Vue.js",
        "TailwindCSS",
        "shadcn-vue",
        "MySQL",
        "REST API",
      ],
      links: [
        {
          type: "Website",
          href: "https://erpplan.xyz/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/erpplan.png",
      video: "",
    },
    {
      title: "Hadith El Madina",
      href: "https://hadithelmadina.com/",
      dates: "2026",
      active: true,
      description:
        "A bilingual (Arabic/English) e-commerce storefront for home and kitchen appliances, built with a custom theme on Laravel Bagisto and Vue.js. Features category navigation, visual/text search, order tracking, mini-cart, and cash-on-delivery checkout.",
      technologies: [
        "Laravel",
        "Bagisto",
        "Vue.js",
        "TailwindCSS",
        "Vite",
        "MySQL",
      ],
      links: [
        {
          type: "Website",
          href: "https://hadithelmadina.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/hadithelmadina.png",
      video: "",
    },
    {
      title: "Vibey",
      href: "https://belley.io/vibey/",
      dates: "2026",
      active: true,
      description:
        "A fast, local-first infinite canvas and mind-mapping desktop app built with Rust and PixiJS v8. Runs at 60 FPS with atomic plain-text local storage, zero cloud lock-in, and a companion Web Clipper.",
      technologies: [
        "Rust",
        "PixiJS v8",
        "Local-First",
        "Web Clipper",
      ],
      links: [
        {
          type: "Website",
          href: "https://belley.io/vibey/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/vibey.png",
      video: "",
    },
    {
      title: "Shopless",
      href: "https://shopless-bay.vercel.app",
      dates: "September 2026",
      active: true,
      description:
        "A clean and responsive e-commerce storefront focused on smooth user experience. Includes instant product filtering, animated cart interactions, simulated checkout flows, and real-time order tracking.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "shadcn/ui",
        "Zustand",
        "DummyJSON API",
      ],
      links: [
        {
          type: "Website",
          href: "https://shopless-bay.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/z3i0/shopless",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/shopless.png",
      video: "",
    },
    {
      title: "Qiraya",
      href: "https://qiraya-z3i0.vercel.app",
      dates: "September 2026",
      active: true,
      description:
        "A distraction-free Quran web app and PWA featuring verse-by-verse recitation highlighting with 200+ reciters, dynamic typography scaling, instant search, and offline reading support.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Motion",
        "next-intl",
        "PWA",
        "Al Quran Cloud API",
      ],
      links: [
        {
          type: "Website",
          href: "https://qiraya-z3i0.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/z3i0/qiraya",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/qiraya.gif",
      video: "",
    },
    {
      title: "Whisk",
      href: "https://whisk-nu.vercel.app",
      dates: "September 2026",
      active: true,
      description:
        "A modern web application for exploring global culinary recipes, built with Next.js 16 and React 19. Features interactive preparation steps, seamless recipe search, and easy saving of favorite meals.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Motion",
        "shadcn/ui",
        "TheMealDB API",
      ],
      links: [
        {
          type: "Website",
          href: "https://whisk-z3i0.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/z3i0/whisk",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/whisk.gif",
      video: "",
    },
    {
      title: "GlotWeave",
      href: "https://github.com/z3i0/GlotWeave",
      dates: "July 2026",
      active: true,
      description:
        "Built a Windows desktop assistant providing real-time, hotkey-driven translation with in-place text replacement across any application. Features multi-provider routing across Google, DeepL, OpenAI, Gemini, and local Ollama LLMs, plus voice-to-text translation and searchable history.",
      technologies: [
        "Python",
        "PySide6",
        "OpenAI",
        "Gemini",
        "DeepL",
        "Ollama",
        "Speech-to-Text",
        "Win32 API",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/z3i0/GlotWeave",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/glotweave.png",
      video: "",
    },
    {
      title: "Adam's Dance Studio",
      href: "https://adamsdancestudio.vercel.app/",
      dates: "February 2026",
      active: true,
      description:
        "A modern, interactive landing page and showcase website for a premier dance academy, built with Vue 3 and Tailwind CSS. Features dynamic course showcases (Ballet, Hip Hop, Bachata), a responsive media gallery, student testimonials, and smooth scroll navigation.",
      technologies: [
        "Vue.js",
        "Vite",
        "TailwindCSS",
        "JavaScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://adamsdancestudio.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/z3i0/adamsdancestudio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/adamsdancestudio.png",
      video: "",
    },
    {
      title: "Nexora",
      href: "https://nexorax.xyz/",
      dates: "2025 - Present",
      active: true,
      description:
        "A comprehensive Discord bot and server management dashboard serving 380+ servers and 160K+ users. Features automated moderation, custom voice channels, server economy systems, and an interactive real-time web control panel.",
      technologies: [
        "Laravel",
        "Inertia.js",
        "Vue.js",
        "TailwindCSS",
        "Discord API",
        "MySQL",
      ],
      links: [
        {
          type: "Website",
          href: "https://nexorax.xyz/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/nexora.png",
      video: "",
    },
  ],
  certificates: [
    {
      title: "Galactic Team Member — NASA Space Apps Challenge 2026",
      issuer: "NASA Space Apps Challenge",
      image: "/nasa-space-apps.jpg",
      dates: "Nov 14–15, 2026",
      credentialId: "",
      description:
        "Awarded for outstanding participation and efforts to address challenges faced on Earth and in space during the 2026 NASA International Space Apps Challenge.",
      skills: ["Hackathon", "Space & Earth Data", "Teamwork", "Problem Solving"],
      link: "",
    },
    {
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "University of Michigan",
      image: "/umich.svg",
      dates: "Jul 2026",
      credentialId: "I7I0Y15O0YGV",
      description:
        "Comprehensive training in foundational Python programming, algorithmic logic, data structures, conditional execution, and function architecture.",
      skills: ["Python", "Programming Basics", "Data Structures", "Problem Solving"],
      link: "https://www.coursera.org/account/accomplishments/records/I7I0Y15O0YGV",
    },
    {
      title: "Questions, Present Progressive and Future Tenses",
      issuer: "UC Irvine",
      image: "/ucirvine.svg",
      dates: "Aug 2026",
      credentialId: "VJGGV0R1ATPV",
      description:
        "Advanced study of English grammar, syntax structuring, question dynamics, and future/progressive tenses for clear professional and technical communication.",
      skills: ["English Communication", "Grammar", "Professional Writing"],
      link: "https://www.coursera.org/account/accomplishments/records/VJGGV0R1ATPV",
    },
    {
      title: "Word Forms and Simple Present Tense",
      issuer: "UC Irvine",
      image: "/ucirvine.svg",
      dates: "Jul 2026",
      credentialId: "CSIPKJSJH5AZ",
      description:
        "In-depth analysis of word formation, morphological patterns, grammatical agreement, and precise present tense usage for global collaboration.",
      skills: ["English Proficiency", "Grammar & Syntax", "Vocabulary"],
      link: "https://www.coursera.org/account/accomplishments/records/CSIPKJSJH5AZ",
    },
  ],
} as const;

export const DATA_AR = {
  ...DATA,
  name: "زياد هاني",
  initials: "زه",
  location: "سان فرانسيسكو، كاليفورنيا",
  description:
    "مهندس برمجيات ومبتكر. شغوف ببناء الأنظمة البرمجية وتطوير الحلول التقنية ومساعدة الآخرين.",
  summary:
    "أنا مطور ويب متكامل و[طالب في تخصص نظم معلومات الأعمال (BIS)](/#education)، شغوف [ببناء تطبيقات ويب حديثة](/#projects) وتحويل الأفكار إلى منتجات حقيقية. أستمتع بالعمل في [تطوير الواجهات الأمامية والخلفية (Full Stack)](/#skills)، واستكشاف التقنيات الجديدة، وتطوير مهاراتي باستمرار. وأسعى دائمًا إلى [اقتناص فرص جديدة للتعلم والبناء](/#contact)، والعمل على [مشاريع مميزة](/#projects) تدفعني للتطور باستمرار.",
  work: [
    {
      company: "حديث المدينة للأجهزة الكهربائية",
      href: "https://hadithelmadina.com/",
      badges: [],
      location: "حضوريًا",
      title: "أخصائي التجارة الإلكترونية والتسويق الرقمي",
      logoUrl: "/hadithelmadina-logo.png",
      start: "نوفمبر 2026",
      end: "حتى الآن",
      description:
        "• إدارة قنوات البيع عبر الإنترنت ومنصات التجارة الإلكترونية والموقع الرسمي للمتجر (hadithelmadina.com).\n• تخطيط وتنفيذ حملات التسويق الرقمي لزيادة الزيارات ومعدلات التحويل وتوسيع قاعدة العملاء أونلاين.\n• الإشراف على عرض كتالوج المنتجات وتحديث الأسعار وتنسيق متابعة الطلبات عبر المنصات الرقمية.",
    },
    {
      company: "Freelance (ERP System Company)",
      href: "#",
      badges: [],
      location: "عن بُعد",
      title: "مطور أنظمة ERP مستقل",
      logoUrl: "",
      start: "يناير 2026",
      end: "حتى الآن",
      description:
        "• تطوير وبرمجة ميزات مخصصة لأنظمة ERP باستخدام Laravel وPython لتوسيع القدرات التشغيلية الأساسية.\n• زيادة إيرادات العملاء بنسبة 10% من خلال تحسينات واجهة وتجربة المستخدم (UI/UX) وتبسيط مسارات الدفع والمخزون.\n• إدارة دورة حياة المشروع بالكامل من جمع المتطلبات التقنية حتى النشر والصيانة السحابية عن بُعد.",
    },
    {
      company: "3D Printing Company",
      href: "#",
      badges: [],
      location: "حضوريًا",
      title: "مدير عمليات",
      logoUrl: "/orek.png",
      start: "أكتوبر 2025",
      end: "أكتوبر 2026",
      description:
        "• إدارة العمليات التشغيلية اليومية وسير خطوط الإنتاج والطلبات لضمان أعلى معايير الجودة والالتزام بالمواعيد.\n• تنسيق المهام بين فرق العمل والتواصل الداخلي، وتطوير آليات تنظيمية متقدمة وسلسة في التعامل مع العملاء.\n• تحسين كفاءة العمليات وتوظيف الحلول التقنية الحديثة لأتمتة مسارات العمل ورفع الإنتاجية.",
    },
    {
      company: "Laravel Edu",
      href: "#",
      badges: [],
      location: "مصر",
      title: "مطور ويب متكامل (Full Stack)",
      logoUrl: "",
      start: "2022",
      end: "2023",
      description:
        "• المشاركة في بناء وتأسيس منصة تعليمية مصرية من الصفر باستخدام Laravel وPHP وأحدث تقنيات الويب.\n• تطوير مزايا كاملة (Full Stack) تشمل إدارة الدورات التعليمية، لوحات تحكم الطلاب، وبوابات الدفع والتسجيل.\n• تصميم قواعد البيانات وبناء واجهات برمجة التطبيقات (RESTful APIs) لتقديم تجربة تعليمية تفاعلية وسريعة.",
    },
  ],
  education: [
    {
      school: "معهد القاهرة العالي",
      href: "https://chi-eg.net/",
      degree: "بكالوريوس نظم معلومات الأعمال (BIS)",
      logoUrl: "/chi.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "الثانوية العامة",
      href: "#",
      degree: "شهادة إتمام الثانوية العامة",
      logoUrl: "",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "NASA Space Apps Giza",
      href: "https://spaceappsgiza.org/",
      dates: "نوفمبر 2026",
      active: true,
      description:
        "المنصة الرسمية المحلية لتحدي NASA Space Apps Challenge في الجيزة، مصر. تدعم اللغتين العربية والإنجليزية، وتضم أرشيف التحديات التفاعلي، الجدول الزمني للرحلة، وبوابة المجتمع للمشاركين في الهاكاثون.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "next-intl",
        "SWR",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://spaceappsgiza.org/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/spaceappsgiza.png",
      video: "",
    },
    {
      title: "ERP Plan",
      href: "https://erpplan.xyz/",
      dates: "2026",
      active: true,
      description:
        "نظام إدارة موارد سحابي متكامل (Cloud ERP) لإدارة المبيعات ونقاط البيع (POS) والمخزون والمحاسبة والفوترة الإلكترونية من مكان واحد، مع واجهة ثنائية اللغة (عربي/إنجليزي) وباقات اشتراك متعددة.",
      technologies: [
        "Laravel",
        "Vue.js",
        "TailwindCSS",
        "shadcn-vue",
        "MySQL",
        "REST API",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://erpplan.xyz/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/erpplan.png",
      video: "",
    },
    {
      title: "حديث المدينة (Hadith El Madina)",
      href: "https://hadithelmadina.com/",
      dates: "2026",
      active: true,
      description:
        "متجر إلكتروني ثنائي اللغة (عربي/إنجليزي) لبيع الأجهزة الكهربائية والمنزلية، مبني بثيم مخصص على Laravel Bagisto وVue.js. يضم تصفح الأقسام، البحث النصي وبالصور، تتبع الطلبات، سلة تسوق تفاعلية، والدفع عند الاستلام.",
      technologies: [
        "Laravel",
        "Bagisto",
        "Vue.js",
        "TailwindCSS",
        "Vite",
        "MySQL",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://hadithelmadina.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/hadithelmadina.png",
      video: "",
    },
    {
      title: "Vibey",
      href: "https://belley.io/vibey/",
      dates: "2026",
      active: true,
      description:
        "تطبيق سطح مكتب سريع للّوحة اللانهائية والخرائط الذهنية بنهج Local-First، مبني باستخدام Rust وPixiJS v8. يعمل بسرعة 60 إطارًا في الثانية مع تخزين محلي في ملفات نصية بدون قيود سحابية، وإضافة Web Clipper مرافقة.",
      technologies: [
        "Rust",
        "PixiJS v8",
        "Local-First",
        "Web Clipper",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://belley.io/vibey/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/vibey.png",
      video: "",
    },
    {
      title: "Shopless",
      href: "https://shopless-bay.vercel.app",
      dates: "سبتمبر 2026",
      active: true,
      description:
        "متجر إلكتروني يركز على تجربة تسوق سريعة وبسيطة، مع فلترة فورية للمنتجات، تأثيرات تفاعلية لإضافة العناصر للسلة، محاكاة لعمليات الدفع، وتتبع مباشر للطلبات.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "shadcn/ui",
        "Zustand",
        "DummyJSON API",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://shopless-bay.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "الكود",
          href: "https://github.com/z3i0/shopless",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/shopless.png",
      video: "",
    },
    {
      title: "Qiraya",
      href: "https://qiraya-z3i0.vercel.app",
      dates: "سبتمبر 2026",
      active: true,
      description:
        "منصة وتطبيق ويب تقدمي (PWA) لقراءة وتدبر القرآن الكريم بدون إعلانات. يدعم +200 قارئ مع تظليل الآيات المتلوة، بحث فوري ذكي، ومزامنة علامات القراءة دون اتصال.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Motion",
        "next-intl",
        "PWA",
        "Al Quran Cloud API",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://qiraya-z3i0.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "الكود",
          href: "https://github.com/z3i0/qiraya",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/qiraya.gif",
      video: "",
    },
    {
      title: "Whisk",
      href: "https://whisk-nu.vercel.app",
      dates: "سبتمبر 2026",
      active: true,
      description:
        "منصة ويب حديثة وسريعة لاستكشاف وصفات الطهي العالمية، مبنية باستخدام Next.js 16 وReact 19. تتيح تصفح آلاف الوصفات، متابعة خطوات التحضير التفاعلية، وحفظ الأكلات المفضلة للرجوع إليها في أي وقت.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Motion",
        "shadcn/ui",
        "TheMealDB API",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://whisk-nu.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "الكود",
          href: "https://github.com/z3i0/whisk",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/whisk.gif",
      video: "",
    },
    {
      title: "GlotWeave",
      href: "https://github.com/z3i0/GlotWeave",
      dates: "يوليو 2026",
      active: true,
      description:
        "تطبيق لسطح المكتب لنظام Windows يوفر ترجمة فورية وسلسة عبر اختصارات لوحة المفاتيح مع استبدال النص تلقائيًا داخل أي تطبيق. يدعم مزودات ذكاء اصطناعي متعددة تشمل OpenAI وGemini وDeepL ونماذج Ollama المحلية، مع ميزة الإدخال الصوتي وسجل ترجمة قابل للبحث والتصدير.",
      technologies: [
        "Python",
        "PySide6",
        "OpenAI",
        "Gemini",
        "DeepL",
        "Ollama",
        "Speech-to-Text",
        "Win32 API",
      ],
      links: [
        {
          type: "الكود",
          href: "https://github.com/z3i0/GlotWeave",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/glotweave.png",
      video: "",
    },
    {
      title: "Adam's Dance Studio",
      href: "https://adamsdancestudio.vercel.app/",
      dates: "فبراير 2026",
      active: true,
      description:
        "موقع تعريفي وتفاعلي حديث لأكاديمية رقص وفنون استعراضية، مبني باستخدام Vue 3 وTailwind CSS. يتضمن استعراضًا تفاعليًا للبرامج التدريبية (الباليه، والهيب هوب، والباتشاتا)، ومعرض وسائط متجاوبًا، وقسمًا لآراء المتدربين مع تجربة تنقل سلسة.",
      technologies: [
        "Vue.js",
        "Vite",
        "TailwindCSS",
        "JavaScript",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://adamsdancestudio.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "الكود",
          href: "https://github.com/z3i0/adamsdancestudio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/adamsdancestudio.png",
      video: "",
    },
    {
      title: "Nexora",
      href: "https://nexorax.xyz/",
      dates: "2025 - حتى الآن",
      active: true,
      description:
        "لوحة تحكم وبوت ديسكورد متكامل لإدارة الخوادم، يخدم أكثر من 380 خادمًا و160 ألف مستخدم. يتيح أتمتة الإشراف، وإدارة القنوات الصوتية المؤقتة، والأنظمة الاقتصادية، مع لوحة تحكم تفاعلية متطورة لإدارة جميع الإعدادات لحظيًا.",
      technologies: [
        "Laravel",
        "Inertia.js",
        "Vue.js",
        "TailwindCSS",
        "Discord API",
        "MySQL",
      ],
      links: [
        {
          type: "الموقع",
          href: "https://nexorax.xyz/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/nexora.png",
      video: "",
    },
  ],
  certificates: [
    {
      title: "Galactic Team Member — NASA Space Apps Challenge 2026",
      issuer: "تحدي ناسا لتطبيقات الفضاء (NASA Space Apps Challenge)",
      image: "/nasa-space-apps.jpg",
      dates: "14–15 نوفمبر 2026",
      credentialId: "",
      description:
        "شهادة تقدير للمشاركة المتميزة والجهود المبذولة في ابتكار حلول للتحديات التي تواجه كوكب الأرض والفضاء خلال تحدي NASA Space Apps Challenge لعام 2026.",
      skills: ["هاكاثون", "بيانات الفضاء والأرض", "العمل الجماعي", "حل المشكلات"],
      link: "",
    },
    {
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "جامعة ميشيغان",
      image: "/umich.svg",
      dates: "يوليو 2026",
      credentialId: "I7I0Y15O0YGV",
      description:
        "تدريب شامل على أساسيات لغة Python، والتفكير الخوارزمي، وهياكل البيانات، وبناء الدوال، والتحكم في تدفق تنفيذ البرامج.",
      skills: ["Python", "أساسيات البرمجة", "هياكل البيانات", "حل المشكلات"],
      link: "https://www.coursera.org/account/accomplishments/records/I7I0Y15O0YGV",
    },
    {
      title: "Questions, Present Progressive and Future Tenses",
      issuer: "جامعة كاليفورنيا، إيرفاين",
      image: "/ucirvine.svg",
      dates: "أغسطس 2026",
      credentialId: "VJGGV0R1ATPV",
      description:
        "دراسة متقدمة في قواعد اللغة الإنجليزية، صياغة الأسئلة، واستخدامات أزمنة المضارع المستمر والمستقبل للتواصل التقني والمهني الفعّال.",
      skills: ["التواصل بالإنجليزية", "قواعد اللغة", "الكتابة المهنية"],
      link: "https://www.coursera.org/account/accomplishments/records/VJGGV0R1ATPV",
    },
    {
      title: "Word Forms and Simple Present Tense",
      issuer: "جامعة كاليفورنيا، إيرفاين",
      image: "/ucirvine.svg",
      dates: "يوليو 2026",
      credentialId: "CSIPKJSJH5AZ",
      description:
        "إتقان أشكال الكلمات وبنيتها المورفولوجية، وتراكيب الجمل وصياغة المضارع البسيط للتحدث والتوثيق البرمجي السليم.",
      skills: ["إتقان الإنجليزية", "بنية الجمل والقواعد", "المصطلحات"],
      link: "https://www.coursera.org/account/accomplishments/records/CSIPKJSJH5AZ",
    },
  ],
};

export type ResumeData = typeof DATA | typeof DATA_AR;

export function getResumeData(lang: "en" | "ar" = "en") {
  return lang === "ar" ? DATA_AR : DATA;
}


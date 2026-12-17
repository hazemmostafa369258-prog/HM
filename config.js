/* ملف مُولَّد تلقائياً من لوحة التحكم (admin). عدّل من اللوحة مش من هنا. */
const CONFIG = {
  "contactForm": {
    "endpoint": "/api/contact",
    "provider": "vercel"
  },
  "countdownProjectLabel": {
    "ar": "ينتهي بعد",
    "en": "Finishes in"
  },
  "links": {
    "email": "mailto:HAZEM.MOSTAFA369258@GMAIL.COM",
    "github": "",
    "linkedin": "https://www.linkedin.com/in/hazem-mustafa-mahmod/",
    "whatsapp": "https://wa.me/201559042340"
  },
  "profile": {
    "bio": {
      "ar": "حازم مصطفى هو مطور برمجيات ومهندس ويب مصري طموح، متخصص في هندسة وبناء تطبيقات الويب الحديثة وحلول المنصات التعليمية وأنظمة الإدارة. يتمتع بخبرة واسعة وقوية في تطوير الواجهات الأمامية والخلفية باستخدام أحدث التقنيات المعاصرة مثل Python، Next.js، TypeScript، JavaScript، PHP، وWordPress.\n\nيسعى دائمًا لتقديم حلول برمجية مبتكرة وعالية الأداء، مع تركيز خاص على تجربة المستخدم، بناء الأنظمة القابلة للتوسع (Scalable Systems)، وربط التطبيقات السحابية. يجمع حازم بين الشغف البرمجي العميق والقدرة على تنفيذ مشاريع متكاملة بكفاءة عالية، مما يجعله الخيار الأمثل لتطوير المشاريع الرقمية والريادية.",
      "en": "Hazem Mostafa is an ambitious Egyptian software engineer and web developer, specializing in engineering and building modern web applications, educational platform solutions, and management systems. He possesses strong and extensive experience in full-stack development using cutting-edge contemporary technologies such as Python, Next.js, TypeScript, JavaScript, PHP, and WordPress.\n\nHe always strives to deliver innovative, high-performance software solutions, with a special focus on user experience, building scalable systems, and integrating cloud applications. Hazem combines deep programming passion with the ability to efficiently execute integrated projects, making him the ideal choice for developing digital and entrepreneurial ventures."
    },
    "name": {
      "ar": "حازم مصطفي ",
      "en": "Hazem Mostafa"
    },
    "photo": "images/me-57fba319.webp",
    "title": {
      "ar": "مطور ويب | مهندس برمجيات ",
      "en": "Web Developer | Software Engineer"
    }
  },
  "projects": [
    {
      "description": {
        "ar": "المشاركة في تصميم وتطوير واجهة المستخدم وتجربة التسوق لمتجر \"تويستد ليلي\" للعطور المستقلة في الولايات المتحدة، مع تحسين الأداء وتسهيل تصفح المنتجات العطرية.",
        "en": "Participated in the UI/UX design and e-commerce development for Twisted Lily, an independent niche perfumery in the US, focusing on performance optimization and a seamless shopping experience."
      },
      "finishAt": "",
      "image": "images/projects/p-e3b83bb1.webp",
      "links": {
        "live": "https://twistedlily.com/",
        "repo": ""
      },
      "status": "done",
      "tech": [
        "Python",
        "JavaScript",
        "TypeScript",
        "HTML"
      ],
      "title": {
        "ar": "متجر تويستد ليلي للعطور",
        "en": "Twisted Lily Perfumess"
      }
    },
    {
      "description": {
        "ar": "منصة SaaS لتحليل بيانات التسويق والمبيعات في لوحة واحدة لحظية: مؤشرات أداء حية، مساعد ذكاء اصطناعي، تتبّع للتحويلات، وتقارير تلقائية — مع باقات مرنة تناسب الفرق الصغيرة والمؤسسات.",
        "en": "A SaaS analytics platform that unifies marketing and sales data in one real-time dashboard: live KPIs, an AI assistant, conversion tracking and automated reports — with flexible tiers for startups and enterprises."
      },
      "finishAt": "",
      "image": "images/projects/p-aurora.webp",
      "links": {
        "live": "/demos/aurora/",
        "repo": ""
      },
      "status": "done",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "UI/UX"
      ],
      "title": {
        "ar": "Aurora — منصة تحليلات ذكية",
        "en": "Aurora — Smart Analytics Platform"
      }
    },
    {
      "description": {
        "ar": "متجر إلكتروني كامل لمنتجات ريفية طبيعية: تصنيفات ومنتجات قابلة للفلترة، سلة مشتريات تفاعلية بحساب تلقائي للشحن المجاني، نشرة بريدية، وتصميم دافئ سريع ومتوافق مع الموبايل.",
        "en": "A full e-commerce storefront for natural farm products: filterable categories, an interactive cart with automatic free-shipping logic, a newsletter and a warm, fast, mobile-first design."
      },
      "finishAt": "",
      "image": "images/projects/p-zaytoun.webp",
      "links": {
        "live": "/demos/zaytoun/",
        "repo": ""
      },
      "status": "done",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "UI/UX"
      ],
      "title": {
        "ar": "زيتون — متجر منتجات ريفية",
        "en": "Zaytoun — Artisan Grocery Store"
      }
    },
    {
      "description": {
        "ar": "نظام سحابي لإدارة العيادات: مواعيد اليوم بحالات الحضور، إضافة مواعيد فورية، بحث في المرضى، مؤشرات للإيرادات وعبء عمل الأطباء، وتقرير أسبوعي للإيرادات — بواجهة عربية RTL بالكامل.",
        "en": "A cloud clinic-management dashboard: daily appointments with attendance states, instant booking, patient search, revenue and doctor-load indicators, and a weekly revenue chart — in a fully RTL Arabic interface."
      },
      "finishAt": "",
      "image": "images/projects/p-nabd.webp",
      "links": {
        "live": "/demos/nabd/",
        "repo": ""
      },
      "status": "done",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "RTL"
      ],
      "title": {
        "ar": "نبض — نظام إدارة العيادات",
        "en": "Nabd — Clinic Management System"
      }
    }
  ],
  "site": {
    "defaultLang": "ar",
    "defaultTheme": "dark",
    "description": {
      "ar": "الموقع الرسمي والمعرض الشخصي للمهندس حازم مصطفى، مبرمج ومطور ويب ومهندس برمجة محترف. تصفح أحدث مشاريع البرمجة والحلول الرقمية وتواصل معي مباشرة.",
      "en": "Official portfolio of Hazem Mostafa, professional Software Engineer and Web Developer. Explore my latest programming projects, digital solutions, and get in touch."
    },
    "domain": "https://hazemmostafa.vercel.app",
    "title": {
      "ar": "حازم مصطفى | مهندس برمجيات",
      "en": "Hazem Mostafa | Software Engineer"
    }
  },
  "skills": [
    {
      "desc": {
        "ar": "هيكلة الصفحات",
        "en": "Page structure"
      },
      "icon": "images/skills/html5.svg",
      "name": "HTML"
    },
    {
      "desc": {
        "ar": "برمجة الواجهات",
        "en": "Interactive front-end"
      },
      "icon": "images/skills/javascript.svg",
      "name": "JavaScript"
    },
    {
      "desc": {
        "ar": "أمان الأنواع",
        "en": "Type safety"
      },
      "icon": "images/skills/typescript.svg",
      "name": "TypeScript"
    },
    {
      "darkInvert": true,
      "desc": {
        "ar": "تطبيقات ويب حديثة",
        "en": "Modern web apps"
      },
      "icon": "images/skills/nextjs.svg",
      "name": "Next.js"
    },
    {
      "desc": {
        "ar": "الخلفية والمنطق البرمجي",
        "en": "Backend & core logic"
      },
      "icon": "images/skills/python.svg",
      "name": "Python"
    },
    {
      "desc": {
        "ar": "تطوير وتخصيص مواقع ووردبريس",
        "en": "WordPress development & customization."
      },
      "icon": "images/skills/wordpress.svg",
      "name": "WordPress"
    },
    {
      "desc": {
        "ar": "أساسيات PHP لتخصيص ووردبريس",
        "en": "PHP basics for WordPress work"
      },
      "icon": "images/skills/php.svg",
      "name": "PHP"
    }
  ],
  "status": {
    "availableAgainAt": "2026-11-05T07:10:03.217Z",
    "contactText": {
      "ar": "متاح للتواصل والاستفسارات",
      "en": "Open for contact & inquiries"
    },
    "countdownLabel": {
      "ar": "هكون متاح بعد",
      "en": "Available again in"
    },
    "state": "available",
    "text": {
      "available": {
        "ar": "متاح للتطوير الآن",
        "en": "Available for development"
      },
      "busy": {
        "ar": "غير متاح حالياً",
        "en": "Currently unavailable"
      }
    }
  }
};

import type { AuditQuestion, PackageTier } from "./types";

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: "growth-starter",
    name: {
      ar: "باقة الانطلاق والنمو",
      en: "Growth Starter",
    },
    subtitle: {
      ar: "مثالية للشركات الناشئة، العيادات، والمتاجر الصاعدة في مصر",
      en: "Ideal for startups, clinics, and emerging Egyptian DTC brands",
    },
    monthlyEgp: 25000,
    monthlyUsd: 500,
    idealFor: {
      ar: "بناء حضور منظم وتدفق مستمر للعملاء من القنوات الرقمية الأساسية",
      en: "Establishing structured brand presence and steady lead/order flow",
    },
    includedDivisions: ["social-media-content", "performance-marketing", "seo-geo"],
    features: [
      { ar: "خطة محتوى شهرية (١٢ تصميم/ريل على منصتين)", en: "Monthly content calendar (12 posts/Reels on 2 platforms)" },
      { ar: "إدارة حملات Meta Ads الممولة وتحسينها أسبوعيًا", en: "Meta Paid Ads management & weekly creative testing" },
      { ar: "ضبط تتبع Meta Pixel & GA4 الأساسي", en: "Clean Meta Pixel & GA4 conversion tracking" },
      { ar: "تحسين ملف خرائط جوجل (Local SEO)", en: "Google Business Profile (Maps) optimization" },
      { ar: "تقرير أداء شهري مفصل بالأرقام والتوصيات", en: "Monthly KPI & ROI executive report" },
    ],
  },
  {
    id: "scale-up-pro",
    name: {
      ar: "باقة التوسع الاحترافية",
      en: "Scale-Up Pro",
    },
    subtitle: {
      ar: "الأكثر طلبًا للشركات النشطة الراغبة في مضاعفة المبيعات وبناء براند قوي",
      en: "Most popular for scaling brands seeking multi-channel revenue velocity",
    },
    monthlyEgp: 55000,
    monthlyUsd: 1100,
    popular: true,
    badge: {
      ar: "الأكثر اختيارًا في مصر",
      en: "Most Popular",
    },
    idealFor: {
      ar: "دمج الإنتاج المرئي مع الإعلانات متعددة القنوات وتحويل الزوار لمبيعات",
      en: "Combining studio video production with omnichannel ads & CRO",
    },
    includedDivisions: [
      "strategy-research",
      "social-media-content",
      "media-production",
      "performance-marketing",
      "seo-geo",
    ],
    features: [
      { ar: "استراتيجية ربع سنوية + تحليل منافسين محدث", en: "Quarterly growth strategy & competitor intelligence" },
      { ar: "إدارة ٣ منصات سوشيال ميديا (٢٠ منشور/ريل شهريًا)", en: "3 social channels managed (20 posts & Reels/month)" },
      { ar: "يوم تصوير استوديو/ميداني شهريًا (٨ ريلز + صور)", en: "1 monthly shoot day (8 Reels + product/brand stills)" },
      { ar: "إعلانات Meta + TikTok + Google Search مع CAPI", en: "Meta + TikTok + Google Ads with server-side CAPI" },
      { ar: "تحسين محركات البحث SEO (٤ مقالات/صفحات شهريًا)", en: "Ongoing SEO & GEO optimization (4 assets/month)" },
      { ar: "ربط الليدز مع CRM / WhatsApp + لوحة تقارير حية", en: "CRM/WhatsApp lead sync + live Looker Studio dashboard" },
    ],
  },
  {
    id: "madar-360-enterprise",
    name: {
      ar: "باقة مدار 360° المتكاملة",
      en: "Madar 360° Enterprise",
    },
    subtitle: {
      ar: "قسم تسويق متكامل تحت تصرفك لكل الفروع الرقمية والتقليدية",
      en: "Your dedicated full-service 360° marketing department across online & offline",
    },
    monthlyEgp: 110000,
    monthlyUsd: 2200,
    idealFor: {
      ar: "المطورين العقاريين، سلاسل المطاعم، المصانع الكبرى، والبراندات المتوسعة إقليميًا",
      en: "Developers, multi-branch retail/F&B chains, B2B exporters & regional leaders",
    },
    includedDivisions: [
      "strategy-research",
      "branding-creative",
      "performance-marketing",
      "social-media-content",
      "media-production",
      "seo-geo",
      "web-ecommerce-martech",
      "offline-pr-events",
    ],
    features: [
      { ar: "فريق مخصص من ٨ تخصصات بقيادة Account Director", en: "Dedicated 8-discipline pod led by a Senior Account Director" },
      { ar: "إنتاج مرئي مكثف (يومي تصوير + موشن جرافيك شهريًا)", en: "Heavy media production (2 shoot days + motion graphics)" },
      { ar: "إدارة جميع القنوات المدفوعة + حملات المؤثرين والـ UGC", en: "Full paid media mix + vetted Egyptian influencer campaigns" },
      { ar: "تطوير صفحات الهبوط وتحسين التحويل (CRO) وبوتات AI", en: "Continuous landing page CRO, automation & AI bots" },
      { ar: "تخطيط إعلانات الطرق OOH والعلاقات العامة والفعاليات", en: "OOH billboard planning, PR placements & event support" },
      { ar: "اجتماع استراتيجي أسبوعي وتقارير ربحية أسبوعية", en: "Weekly executive growth sprints & revenue attribution" },
    ],
  },
];

export const STAGE_MULTIPLIERS = [
  {
    id: "startup",
    label: { ar: "مشروع ناشئ / فرع واحد", en: "Startup / Single Branch" },
    multiplier: 0.85,
  },
  {
    id: "sme",
    label: { ar: "شركة نامية / براند متوسط", en: "Growing SME / Active Brand" },
    multiplier: 1.0,
  },
  {
    id: "enterprise",
    label: { ar: "شركة كبرى / عدة فروع", en: "Enterprise / Multi-Branch" },
    multiplier: 1.45,
  },
];

export const AD_SPEND_OPTIONS = [
  { id: "under-20k", label: { ar: "أقل من ٢٠,٠٠٠ ج.م / شهر", en: "Under 20,000 EGP / mo" } },
  { id: "20k-60k", label: { ar: "٢٠,٠٠٠ – ٦٠,٠٠٠ ج.م / شهر", en: "20,000 – 60,000 EGP / mo" } },
  { id: "60k-150k", label: { ar: "٦٠,٠٠٠ – ١٥٠,٠٠٠ ج.م / شهر", en: "60,000 – 150,000 EGP / mo" } },
  { id: "150k-plus", label: { ar: "+١٥٠,٠٠٠ ج.م / شهر", en: "150,000+ EGP / mo" } },
];

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: "q1",
    pillar: "acquisition",
    pillarName: { ar: "الاستحواذ والإعلانات", en: "Acquisition & Paid Media" },
    question: {
      ar: "كيف تحصل شركتك حاليًا على أغلب العملاء الجدد؟",
      en: "How does your business currently acquire most new customers?",
    },
    options: [
      {
        label: { ar: "توصيات شخصية فقط أو بوستات عشوائية بدون خطة", en: "Word of mouth only or random boosted posts" },
        score: 25,
        recommendationDivision: "strategy-research",
      },
      {
        label: { ar: "إعلانات ميتا فقط لكن بتكلفة عميل متقلبة", en: "Meta ads only, with unstable lead costs" },
        score: 55,
        recommendationDivision: "performance-marketing",
      },
      {
        label: { ar: "أكثر من قناة (Meta + Google/TikTok) بأهداف واضحة", en: "Multi-channel (Meta + Google/TikTok) with clear KPIs" },
        score: 85,
        recommendationDivision: "performance-marketing",
      },
      {
        label: { ar: "منظومة متكاملة: إعلانات + سيو + إحالات + أوفلاين", en: "Omnichannel engine: Paid + SEO + Retention + Offline" },
        score: 100,
        recommendationDivision: "offline-pr-events",
      },
    ],
  },
  {
    id: "q2",
    pillar: "brand",
    pillarName: { ar: "الهوية والمحتوى", en: "Brand & Content" },
    question: {
      ar: "ما مدى جاهزية هويتك البصرية ومحتوى الفيديو (Reels / TikTok)؟",
      en: "How strong is your visual identity and short-form video output?",
    },
    options: [
      {
        label: { ar: "شعار قديم وتصميمات غير موحدة بدون فيديو", en: "Outdated logo, inconsistent graphics, no video" },
        score: 20,
        recommendationDivision: "branding-creative",
      },
      {
        label: { ar: "تصميمات جيدة لكن نقص واضح في الفيديوهات والـ UGC", en: "Decent graphics, but lacking Reels & UGC videos" },
        score: 55,
        recommendationDivision: "media-production",
      },
      {
        label: { ar: "هوية واضحة ومحتوى منتظم لكن التفاعل والتحويل ضعيف", en: "Consistent identity & posts, but low DM/lead conversion" },
        score: 75,
        recommendationDivision: "social-media-content",
      },
      {
        label: { ar: "هوية مميزة وإنتاج فيديو شهري عالي التحويل", en: "Distinct brand system & high-converting monthly video shoots" },
        score: 100,
        recommendationDivision: "media-production",
      },
    ],
  },
  {
    id: "q3",
    pillar: "conversion",
    pillarName: { ar: "الموقع وتجربة الشراء", en: "Website & Conversion" },
    question: {
      ar: "أين يذهب العميل بعد الضغط على إعلانك أو البحث عنك؟",
      en: "Where do prospects land after clicking your ad or searching for you?",
    },
    options: [
      {
        label: { ar: "لا يوجد موقع؛ كل التواصل رسائل يدوية على الصفحة", en: "No website; everything goes to manual social inbox" },
        score: 30,
        recommendationDivision: "web-ecommerce-martech",
      },
      {
        label: { ar: "موقع تعريفي بطيء أو صفحة شراء غير مهيأة للموبايل", en: "Slow brochure site or unoptimized mobile checkout" },
        score: 50,
        recommendationDivision: "web-ecommerce-martech",
      },
      {
        label: { ar: "موقع سريع أو متجر لكن بدون أتمتة واتساب أو CRM", en: "Fast site/store, but missing CRM or WhatsApp automation" },
        score: 80,
        recommendationDivision: "web-ecommerce-martech",
      },
      {
        label: { ar: "صفحات هبوط/متجر محلي سريع + Paymob/Bosta + CRM متكامل", en: "High-CVR landing pages/store + local payments + live CRM" },
        score: 100,
        recommendationDivision: "web-ecommerce-martech",
      },
    ],
  },
  {
    id: "q4",
    pillar: "acquisition",
    pillarName: { ar: "الظهور في جوجل والذكاء الاصطناعي", en: "Google & AI Search" },
    question: {
      ar: "إذا بحث عميل في مصر على جوجل أو خرائط جوجل أو ChatGPT عن خدمتك الآن؟",
      en: "What happens when an Egyptian buyer searches Google, Maps, or ChatGPT for your category?",
    },
    options: [
      {
        label: { ar: "لا نظهر تقريبًا والمنافسون يأخذون كل الزيارات", en: "We barely appear; competitors capture the searches" },
        score: 20,
        recommendationDivision: "seo-geo",
      },
      {
        label: { ar: "نظهر باسم الشركة فقط لكن ليس بكلمات الخدمة أو الخرائط", en: "Brand name shows up, but not commercial keywords or Maps" },
        score: 50,
        recommendationDivision: "seo-geo",
      },
      {
        label: { ar: "تواجد جيد على خرائط جوجل وبعض المقالات", en: "Solid Google Maps listing and a few ranking pages" },
        score: 80,
        recommendationDivision: "seo-geo",
      },
      {
        label: { ar: "تصدر المراكز الأولى في جوجل والخرائط وترشيحات الذكاء الاصطناعي", en: "Top-3 rankings across Google, Maps, and AI recommendations" },
        score: 100,
        recommendationDivision: "seo-geo",
      },
    ],
  },
  {
    id: "q5",
    pillar: "tracking",
    pillarName: { ar: "القياس والبيانات", en: "Tracking & Analytics" },
    question: {
      ar: "هل تعرف بدقة أي إعلان أو قناة حققت لك المبيعات الفعلية الشهر الماضي؟",
      en: "Do you know with precision which campaign drove closed sales last month?",
    },
    options: [
      {
        label: { ar: "لا، نقيس بالمشاهدات واللايكات أو التخمين العام", en: "No—we mostly look at reach, likes, or rough estimates" },
        score: 20,
        recommendationDivision: "performance-marketing",
      },
      {
        label: { ar: "لدينا Pixel أساسي لكن البيانات غير متطابقة مع المبيعات", en: "Basic Pixel installed, but numbers don't match actual sales" },
        score: 55,
        recommendationDivision: "performance-marketing",
      },
      {
        label: { ar: "نتابع تكلفة الليد/الطلب أسبوعيًا لكن بدون ربط CRM كامل", en: "Weekly CPL/CPA tracking, without full CRM attribution" },
        score: 80,
        recommendationDivision: "web-ecommerce-martech",
      },
      {
        label: { ar: "نعم، GA4 + CAPI + لوحة تقارير مربوطة بالمبيعات الفعلية", en: "Yes—GA4 + CAPI + CRM revenue attribution dashboard" },
        score: 100,
        recommendationDivision: "strategy-research",
      },
    ],
  },
  {
    id: "q6",
    pillar: "brand",
    pillarName: { ar: "الانتشار والثقة في السوق", en: "Market Authority & Scale" },
    question: {
      ar: "ما هو هدفك الرئيسي خلال الـ ٦ أشهر القادمة في السوق المصري؟",
      en: "What is your #1 business goal for the next 6 months in Egypt?",
    },
    options: [
      {
        label: { ar: "تأسيس البراند وبناء قاعدة عملاء أولى بسرعة", en: "Launch properly and acquire initial traction fast" },
        score: 50,
        recommendationDivision: "strategy-research",
      },
      {
        label: { ar: "مضاعفة المبيعات الإلكترونية أو حجوزات العملاء يوميًا", en: "Double daily e-commerce orders or qualified leads" },
        score: 70,
        recommendationDivision: "performance-marketing",
      },
      {
        label: { ar: "خفض تكلفة الإعلانات وبناء مبيعات مجانية عبر SEO والمحتوى", en: "Lower ad dependency via compounding SEO & organic content" },
        score: 80,
        recommendationDivision: "seo-geo",
      },
      {
        label: { ar: "قيادة السوق والتوسع بفروع جديدة وحملات 360°", en: "Category leadership, new branches & 360° online/offline scale" },
        score: 95,
        recommendationDivision: "offline-pr-events",
      },
    ],
  },
];

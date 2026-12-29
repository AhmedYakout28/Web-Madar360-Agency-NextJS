import type { IndustryProfile } from "./types";

export const EGYPT_INDUSTRIES: IndustryProfile[] = [
  {
    slug: "real-estate",
    name: {
      ar: "العقارات والتطوير العقاري",
      en: "Real Estate & Developments",
    },
    tagline: {
      ar: "توليد عملاء مؤهلين بقدرة شرائية حقيقية لمشروعات القاهرة الجديدة، زايد، العاصمة، والساحل",
      en: "High-net-worth lead generation for New Cairo, Zayed, New Capital & North Coast launches",
    },
    accent: "amber",
    buyerBehavior: {
      ar: "المشتري العقاري في مصر يقارن بين ٥ إلى ٧ مطورين قبل حجز المعاينة، ويبحث في جوجل ويوتيوب عن سابقة الأعمال ومصداقية التسليم قبل أن يترك رقمه.",
      en: "Egyptian property buyers compare 5–7 developers, research delivery track records on Google/YouTube, and demand rapid WhatsApp/sales callback within 10 minutes.",
    },
    winningChannels: [
      { ar: "إعلانات Meta & Google Search عالية التأهيل", en: "Lead-Qualified Meta & Google Search Ads" },
      { ar: "جولات فيديو سينمائية ودرون للمشروع", en: "Cinematic Drone & Show-Unit Video Tours" },
      { ar: "الربط الفوري مع CRM المبيعات العقارية", en: "Real-Time CRM Routing & WhatsApp Follow-Up" },
      { ar: "لوحات الطرق OOH على الدائري والمحور", en: "Prime Cairo OOH Billboards + Retargeting" },
    ],
    commonPitfalls: [
      { ar: "جمع أرقام غير مؤهلة بأسئلة سطحية تستهلك وقت فريق المبيعات", en: "Collecting low-intent leads without budget/unit pre-qualification" },
      { ar: "عدم تتبع الصفقات المغلقة فعليًا (Offline Conversions)", en: "Failing to feed closed-deal data back into ad algorithms" },
    ],
    recommendedDivisions: ["performance-marketing", "media-production", "web-ecommerce-martech", "offline-pr-events"],
    sampleRoi: {
      ar: "خفض تكلفة العميل المؤهل بنسبة 41% مع رفع نسبة حجوزات المعاينة في مشروعين بالتجمع وزايد.",
      en: "41% lower cost per qualified booking across New Cairo & Sheikh Zayed launches.",
    },
  },
  {
    slug: "ecommerce-fashion",
    name: {
      ar: "المتاجر الإلكترونية والأزياء",
      en: "E-Commerce & Fashion Brands",
    },
    tagline: {
      ar: "مضاعفة الطلبات اليومية وتقليل المرتجعات من خلال إعلانات الفيديو وتجربة شراء مصرية سلسة",
      en: "Scaling daily orders and slashing COD returns via UGC video ads & localized checkout",
    },
    accent: "emerald",
    buyerBehavior: {
      ar: "٨٥٪ من تسوق الأزياء والمنتجات في مصر يتم عبر الموبايل بين تيك توك وإنستجرام، مع حساسية كبيرة لوضوح المقاسات وتكلفة الشحن وخيار الدفع عند الاستلام أو التقسيط.",
      en: "85%+ of Egyptian e-commerce happens on mobile via TikTok & Instagram, where clear sizing, shipping speed, and COD/ValU options make or break conversion.",
    },
    winningChannels: [
      { ar: "فيديوهات UGC وReels سريعة الإيقاع", en: "Native UGC & TikTok Spark Ads" },
      { ar: "إعلانات الكتالوج الديناميكية (DPA)", en: "Dynamic Catalog Retargeting (Meta & Google)" },
      { ar: "متجر سريع مربوط بـ Paymob وBosta", en: "Frictionless Shopify/Paymob/Bosta Checkout" },
      { ar: "تأكيد الطلبات واسترداد السلات عبر واتساب", en: "WhatsApp Cart Recovery & COD Verification" },
    ],
    commonPitfalls: [
      { ar: "ارتفاع نسبة المرتجعات (RTO) لعدم تأكيد الطلب قبل الشحن", en: "High COD return rates due to unverified dispatches" },
      { ar: "إرسال الزوار لصفحات بطيئة بدون صور واقعية للمنتج", en: "Sending paid traffic to slow pages without real fit/demo visuals" },
    ],
    recommendedDivisions: ["performance-marketing", "media-production", "web-ecommerce-martech", "social-media-content"],
    sampleRoi: {
      ar: "تحقيق عائد 5.8x ROAS وخفض مرتجعات الدفع عند الاستلام بنسبة 34% خلال 90 يومًا.",
      en: "5.8x blended ROAS and 34% drop in COD return rates within 90 days.",
    },
  },
  {
    slug: "healthcare-clinics",
    name: {
      ar: "العيادات والمراكز الطبية والتجميل",
      en: "Clinics, Healthcare & Aesthetics",
    },
    tagline: {
      ar: "ملء جدول الحجوزات اليومي وبناء ثقة طبية راسخة عبر خرائط جوجل والفيديو التوعوي",
      en: "Consistent daily patient bookings powered by Google Maps SEO & authority doctor videos",
    },
    accent: "cyan",
    buyerBehavior: {
      ar: "المريض المصري يبحث أولًا عن الثقة والتخصص وخبرة الطبيب عبر فيديوهات قصيرة واضحة وتقييمات جوجل مابس القريبة من منطقته قبل حجز الكشف.",
      en: "Patients evaluate medical trust through short educational doctor Reels and nearby Google Maps reviews before calling or booking via WhatsApp.",
    },
    winningChannels: [
      { ar: "تصدر نتائج خرائط جوجل المحلية (Local SEO)", en: "Top-3 Google Maps Local SEO Dominance" },
      { ar: "فيديوهات توعوية قصيرة للطبيب", en: "Trust-Building Doctor Reels & Case Results" },
      { ar: "حملات حجز مباشرة عبر واتساب", en: "Direct-to-WhatsApp Booking Campaigns" },
      { ar: "نظام تذكير ومتابعة مواعيد المرضى", en: "Automated Appointment & Follow-Up CRM" },
    ],
    commonPitfalls: [
      { ar: "محتوى طبي جامد أو مبيعي يفقد المريض الشعور بالأمان", en: "Overly salesy medical ads that violate platform policies or lose trust" },
      { ar: "تأخر الرد على استفسارات الحجز في الكومنتات والواتساب", en: "Slow inbox replies causing patients to book the next clinic" },
    ],
    recommendedDivisions: ["seo-geo", "social-media-content", "media-production", "performance-marketing"],
    sampleRoi: {
      ar: "أكثر من 420 حجزًا شهريًا مؤكدًا لمركز طبي متكامل بالشيخ زايد بنسبة إشغال 92%.",
      en: "420+ confirmed monthly patient bookings and 92% clinic chair utilization.",
    },
  },
  {
    slug: "fnb-hospitality",
    name: {
      ar: "المطاعم والكافيهات والضيافة (F&B)",
      en: "Restaurants, Cafes & Hospitality",
    },
    tagline: {
      ar: "تحويل الشهية البصرية إلى زيارات فعلية للفروع وطلبات توصيل متكررة",
      en: "Turning mouthwatering visuals into packed tables, footfall, and repeat direct delivery",
    },
    accent: "rose",
    buyerBehavior: {
      ar: "رواد المطاعم في مصر يتأثرون بشدة بتصوير الطعام الاحترافي ومراجعات فود بلوجرز المحليين، ويبحثون على خرائط جوجل عن التقييمات والأجواء في محيطهم.",
      en: "Egyptian diners discover new spots through crave-worthy food Reels, trusted local foodies, and weekend 'near me' Google Maps searches.",
    },
    winningChannels: [
      { ar: "تصوير أطباق وأجواء احترافي (Food Styling)", en: "Editorial Food Styling & Crave Reels" },
      { ar: "حملات جغرافية حول الفروع (Geo-Fencing)", en: "Hyper-Local Geo-Fenced Paid Social" },
      { ar: "تعاون مدروس مع صانعي محتوى الطعام", en: "Curated Local Food Creator Tastings" },
      { ar: "برامج ولاء ومنيو رقمي وطلب مباشر", en: "Direct Ordering QR Menu & Loyalty Flows" },
    ],
    commonPitfalls: [
      { ar: "الاعتماد الكامل على تطبيقات التوصيل ذات العمولات المرتفعة", en: "Over-reliance on high-commission aggregator apps instead of direct orders" },
      { ar: "تصوير سريع غير احترافي يظلم جودة الطعام والمكان", en: "Low-light phone shots that fail to convey ambiance and taste" },
    ],
    recommendedDivisions: ["media-production", "social-media-content", "seo-geo", "branding-creative"],
    sampleRoi: {
      ar: "زيادة زيارات الفروع بنسبة 68% ومضاعفة الطلبات المباشرة بدون عمولات تطبيقات.",
      en: "68% dine-in footfall growth and 2.4x commission-free direct delivery orders.",
    },
  },
  {
    slug: "b2b-industrial",
    name: {
      ar: "الشركات والمصانع والتصدير (B2B)",
      en: "B2B, Manufacturing & Export",
    },
    tagline: {
      ar: "جذب عقود الشركات والموزعين والمستوردين داخل مصر والخليج وأوروبا",
      en: "Capturing enterprise contracts, distributors, and export buyers across Egypt & MENA",
    },
    accent: "indigo",
    buyerBehavior: {
      ar: "قرارات الـ B2B تمر بلجان مشتريات وإدارات فنية؛ لذلك يحتاج المشتري موقعًا مؤسسيًا قويًا، ملف شركة احترافي، ومصداقية على LinkedIn وGoogle Search.",
      en: "B2B procurement teams vet credibility through crisp corporate websites, technical specs, LinkedIn authority, and Google Search visibility.",
    },
    winningChannels: [
      { ar: "إعلانات وبناء سلطة على LinkedIn", en: "LinkedIn ABM & Executive Thought Leadership" },
      { ar: "الظهور الأول في Google Search B2B", en: "High-Intent Commercial B2B SEO & Google Ads" },
      { ar: "مواقع مؤسسية وفيديوهات خطوط الإنتاج", en: "Corporate Websites & Factory Capability Films" },
      { ar: "المعارض التجارية المتخصصة وأتمتة الـ CRM", en: "Trade Show Activation + B2B CRM Nurture" },
    ],
    commonPitfalls: [
      { ar: "غياب موقع حديث بالإنجليزية يعكس حجم المصنع للتصدير", en: "Outdated web presence hurting export & distributor credibility" },
      { ar: "إهمال LinkedIn واستخدام أساليب B2C غير مناسبة", en: "Using consumer social tactics instead of decision-maker targeting" },
    ],
    recommendedDivisions: ["strategy-research", "web-ecommerce-martech", "seo-geo", "offline-pr-events"],
    sampleRoi: {
      ar: "٣٨ طلب عرض سعر استراتيجي (RFQs) من مستوردين في السعودية والإمارات لمصنع بالعاشر من رمضان.",
      en: "38 qualified export RFQs from GCC distributors for a 10th of Ramadan manufacturer.",
    },
  },
  {
    slug: "education-edtech",
    name: {
      ar: "التعليم والأكاديميات والـ EdTech",
      en: "Education, Academies & EdTech",
    },
    tagline: {
      ar: "توسيع التسجيل في الدبلومات والمدارس الدولية والمنصات التعليمية طوال العام",
      en: "Filling cohorts, international school admissions, and online courses year-round",
    },
    accent: "violet",
    buyerBehavior: {
      ar: "الطلاب وأولياء الأمور في مصر يبحثون عن قصص نجاح الخريجين، جودة المحتوى التعليمي المجاني، وسهولة التسجيل والتقسيط أونلاين.",
      en: "Students and parents look for alumni proof, free value webinars, transparent curriculum value, and easy installment enrollment.",
    },
    winningChannels: [
      { ar: "قمع الويبينار والحصص التجريبية المجانية", en: "Free Masterclass & Webinar Acquisition Funnels" },
      { ar: "فيديوهات قصص نجاح الطلاب والخريجين", en: "Alumni Outcome & Testimonial Stories" },
      { ar: "حملات Meta & TikTok & Google Search", en: "Omnichannel Enrollment Campaigns" },
      { ar: "أتمتة متابعة المسجلين عبر الواتساب", en: "Automated WhatsApp Admissions Nurturing" },
    ],
    commonPitfalls: [
      { ar: "إعلانات مباشرة على دفع مبالغ كبيرة بدون بناء قيمة مسبقة", en: "Cold selling high-ticket courses without a trust-building lead magnet" },
      { ar: "فقدان ٥٠٪ من المهتمين بين التسجيل والدفع", en: "Drop-offs between inquiry and enrollment due to manual follow-up" },
    ],
    recommendedDivisions: ["strategy-research", "performance-marketing", "social-media-content", "web-ecommerce-martech"],
    sampleRoi: {
      ar: "تضاعف أعداد الملتحقين بنسبة 3.1x خلال موسم القبول مع خفض تكلفة الطالب المسجل 36%.",
      en: "3.1x student enrollment growth with 36% lower cost per enrolled learner.",
    },
  },
];

import type { CaseStudy } from "./types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "new-cairo-real-estate-launch",
    title: {
      ar: "إطلاق مشروع سكني وتجاري متكامل في القاهرة الجديدة",
      en: "Integrated Residential & Commercial Launch in New Cairo",
    },
    clientType: {
      ar: "مطور عقاري — التجمع الخامس",
      en: "Real Estate Developer — Fifth Settlement",
    },
    location: { ar: "القاهرة الجديدة", en: "New Cairo" },
    industrySlug: "real-estate",
    industryName: { ar: "العقارات والتطوير العقاري", en: "Real Estate" },
    divisionSlugs: ["strategy-research", "performance-marketing", "media-production", "web-ecommerce-martech"],
    accent: "amber",
    headlineMetric: "41% ↓ CPL",
    headlineLabel: { ar: "انخفاض تكلفة العميل المؤهل", en: "Lower Cost Per Qualified Lead" },
    summary: {
      ar: "إعادة بناء قمع الاستحواذ العقاري من الصفر باستخدام جولات درون سينمائية وصفحة هبوط ذكية مربوطة بالـ CRM، مما حقق ١٨٤ معاينة فعلية خلال ٨ أسابيع.",
      en: "Rebuilt the property acquisition funnel with cinematic drone tours and a CRM-synced qualification landing page, generating 184 site visits in 8 weeks.",
    },
    challenge: {
      ar: "كان المطور يعاني من ارتفاع تكلفة الليد على ميتا مع نسبة تواصل ضعيفة (أقل من 18% عملاء جادين) وبطء فريق المبيعات في الوصول للبيانات.",
      en: "The developer faced soaring Meta lead costs with under 18% sales qualification and delayed manual spreadsheet handoffs.",
    },
    strategy: {
      ar: "أنتجنا فيديوهات جولة افتراضية بالدرون والـ 3D، وأنشأنا صفحة هبوط سريعة بأسئلة تأهيل ذكية (الميزانية + نظام السداد) مربوطة مباشرة بـ Zoho CRM وتنبيهات واتساب فورية.",
      en: "Produced 4K drone/3D walkthroughs, built a bilingual qualification landing page, and wired instant Meta CAPI + Zoho CRM + WhatsApp routing.",
    },
    metrics: [
      {
        label: { ar: "تكلفة الليد المؤهل", en: "Cost Per Qualified Lead" },
        before: { ar: "٨٩٠ ج.م", en: "890 EGP" },
        after: { ar: "٥٢٥ ج.م", en: "525 EGP" },
        delta: "-41%",
      },
      {
        label: { ar: "نسبة تأهيل المبيعات", en: "Sales Qualification Rate" },
        before: { ar: "١٨٪", en: "18%" },
        after: { ar: "٤٧٪", en: "47%" },
        delta: "+161%",
      },
      {
        label: { ar: "حجوزات المعاينة في ٨ أسابيع", en: "Site Visits in 8 Weeks" },
        before: { ar: "٥٤ معاينة", en: "54 Visits" },
        after: { ar: "١٨٤ معاينة", en: "184 Visits" },
        delta: "3.4x",
      },
    ],
    deliverables: [
      { ar: "دراسة المنافسين وتموضع المشروع", en: "Competitor & Pricing Positioning" },
      { ar: "تصوير درون وفيلم ترويجي للمشروع", en: "4K Drone & Hero Brand Film" },
      { ar: "صفحة هبوط ثنائية اللغة + ربط CRM", en: "Bilingual Landing Page + Zoho CRM" },
      { ar: "حملات Meta & Google Search مع CAPI", en: "Meta & Google Search + CAPI" },
    ],
    duration: { ar: "٣ أشهر", en: "3 Months" },
    quote: {
      text: {
        ar: "مدار 360° غيرت طريقة عمل فريق المبيعات عندنا؛ لأول مرة الليدز بتوصل جاهزة وعارفة الأسعار والمساحات قبل المكالمة.",
        en: "Madar 360° transformed our sales pipeline—leads now arrive pre-educated on unit pricing and payment plans.",
      },
      author: { ar: "م. طارق المنشاوي", en: "Eng. Tarek El-Menshawy" },
      role: { ar: "رئيس قطاع المبيعات والتسويق", en: "VP of Sales & Marketing" },
    },
  },
  {
    slug: "cairo-streetwear-ecommerce-scale",
    title: {
      ar: "توسيع براند أزياء مصري من ٢٠ إلى ١٦٥ طلب يوميًا",
      en: "Scaling an Egyptian Streetwear Brand from 20 to 165 Daily Orders",
    },
    clientType: {
      ar: "براند أزياء شبابية — متجر إلكتروني",
      en: "Local Fashion DTC Brand — Cairo",
    },
    location: { ar: "القاهرة والإسكندرية", en: "Cairo & Alexandria" },
    industrySlug: "ecommerce-fashion",
    industryName: { ar: "المتاجر الإلكترونية والأزياء", en: "E-Commerce & Fashion" },
    divisionSlugs: ["branding-creative", "performance-marketing", "media-production", "web-ecommerce-martech"],
    accent: "emerald",
    headlineMetric: "5.8x ROAS",
    headlineLabel: { ar: "متوسط العائد على الإنفاق الإعلاني", en: "Blended Return on Ad Spend" },
    summary: {
      ar: "إعادة تصميم تجربة الدفع على Shopify وربط Paymob وBosta مع استراتيجية إعلانات TikTok UGC خفضت المرتجعات ورفعت المبيعات الشهرية لأكثر من ٣.٢ مليون جنيه.",
      en: "Redesigned Shopify checkout with Paymob & Bosta automation paired with TikTok UGC creatives, crossing 3.2M EGP monthly revenue.",
    },
    challenge: {
      ar: "كان المتجر يعاني من سلات متروكة تتجاوز 74% ونسبة مرتجعات الدفع عند الاستلام (COD) تصل إلى 29% مع تشبع الإعلانات الثابتة.",
      en: "74% cart abandonment, 29% COD return rate, and severe ad fatigue on static studio imagery.",
    },
    strategy: {
      ar: "طوّرنا هوية تغليف مميزة، وأنتجنا ١٦ فيديو UGC شهريًا، وأضفنا دليل مقاسات تفاعلي مع تأكيد أوتوماتيكي للطلبات على واتساب وحافز خصم ١٠٪ للدفع الإلكتروني عبر Paymob/InstaPay.",
      en: "Refreshed packaging, launched 16 monthly UGC TikTok/Reels creatives, added interactive fit guides, WhatsApp COD confirmation, and prepaid Paymob incentives.",
    },
    metrics: [
      {
        label: { ar: "الطلبات اليومية", en: "Daily Orders" },
        before: { ar: "٢٠ طلب/يوم", en: "20 orders/day" },
        after: { ar: "١٦٥ طلب/يوم", en: "165 orders/day" },
        delta: "8.2x",
      },
      {
        label: { ar: "مرتجعات الدفع عند الاستلام", en: "COD Return Rate" },
        before: { ar: "٢٩٪", en: "29%" },
        after: { ar: "١٩٪", en: "19%" },
        delta: "-34%",
      },
      {
        label: { ar: "معدل تحويل المتجر", en: "Store Conversion Rate" },
        before: { ar: "١.١٪", en: "1.1%" },
        after: { ar: "٣.٣٪", en: "3.3%" },
        delta: "3.0x",
      },
    ],
    deliverables: [
      { ar: "إعادة تصميم متجر Shopify + ربط Bosta & Paymob", en: "Shopify CRO + Bosta & Paymob Setup" },
      { ar: "١٦ فيديو UGC وReels شهريًا", en: "16 Monthly UGC & TikTok Creatives" },
      { ar: "هيكلة حملات Meta & TikTok Dynamic Ads", en: "Meta & TikTok Catalog Scaling" },
      { ar: "أتمتة واتساب لاسترداد السلات وتأكيد COD", en: "WhatsApp Cart Recovery & COD Verify" },
    ],
    duration: { ar: "٤ أشهر", en: "4 Months" },
  },
  {
    slug: "sheikh-zayed-medical-center-seo",
    title: {
      ar: "مضاعفة الحجوزات الشهرية لمركز طبي وتجميلي بالشيخ زايد",
      en: "Doubling Monthly Patient Bookings for a Sheikh Zayed Medical Center",
    },
    clientType: {
      ar: "مركز طبي وتجميلي متعدد التخصصات",
      en: "Multi-Specialty Medical & Dental Center",
    },
    location: { ar: "الشيخ زايد — الجيزة", en: "Sheikh Zayed, Giza" },
    industrySlug: "healthcare-clinics",
    industryName: { ar: "العيادات والمراكز الطبية", en: "Healthcare & Clinics" },
    divisionSlugs: ["seo-geo", "social-media-content", "media-production", "performance-marketing"],
    accent: "cyan",
    headlineMetric: "420+ Bookings/Mo",
    headlineLabel: { ar: "حجز شهري مؤكد بالعيادات", en: "Confirmed Monthly Patient Bookings" },
    summary: {
      ar: "الدمج بين تصدر خرائط جوجل المحلية في زايد وأكتوبر مع فيديوهات توعوية قصيرة للأطباء حقق ٤٢٠+ حجزًا شهريًا مع انخفاض الاعتماد على الإعلانات بنسبة 45%.",
      en: "Combining #1 Google Maps Local SEO across Zayed/October with relatable doctor Reels drove 420+ monthly bookings while cutting paid ad reliance by 45%.",
    },
    challenge: {
      ar: "اعتماد المركز الكلي على إعلانات فيسبوك الممولة مما تسبب في ارتفاع تكلفة المريض وقلة الحجوزات في العيادات ذات الهامش المرتفع.",
      en: "100% dependence on expensive Meta lead ads with low show-up rates for high-value procedures.",
    },
    strategy: {
      ar: "بنينا سلطة المركز في خرائط جوجل ومقالات السيو الطبي بالعربي، وصورنا ٢٤ ريل توعوي سريع للأطباء، مع ربط الحجز بنظام تذكير آلي عبر واتساب قبل الموعد بـ ٢٤ ساعة.",
      en: "Captured Top-3 Local Pack rankings in West Cairo, filmed 24 concise doctor Q&A Reels, and deployed automated WhatsApp 24-hour appointment reminders.",
    },
    metrics: [
      {
        label: { ar: "مكالمات وحجوزات خرائط جوجل", en: "Google Maps Organic Bookings" },
        before: { ar: "٣٥ / شهر", en: "35 / mo" },
        after: { ar: "١٩٠ / شهر", en: "190 / mo" },
        delta: "5.4x",
      },
      {
        label: { ar: "نسبة حضور المرضى للموعد", en: "Appointment Show-Up Rate" },
        before: { ar: "٥٨٪", en: "58%" },
        after: { ar: "٨٦٪", en: "86%" },
        delta: "+48%",
      },
      {
        label: { ar: "نسبة إشغال العيادات", en: "Clinic Utilization Rate" },
        before: { ar: "٥٢٪", en: "52%" },
        after: { ar: "٩٢٪", en: "92%" },
        delta: "+77%",
      },
    ],
    deliverables: [
      { ar: "تحسين خرائط جوجل + استراتيجية تقييمات", en: "Local SEO & Review Velocity Engine" },
      { ar: "إنتاج ٢٤ ريل طبي شهريًا", en: "Monthly Doctor Video Production" },
      { ar: "أتمتة حجوزات وتذكير واتساب", en: "WhatsApp Appointment Automation" },
    ],
    duration: { ar: "٥ أشهر", en: "5 Months" },
  },
  {
    slug: "maadi-fnb-bistro-expansion",
    title: {
      ar: "إعادة إطلاق سلسلة مطاعم وكافيهات بالمعادي والتجمع ورفع الطلب المباشر",
      en: "Rebranding & Growing Direct Orders for a Cairo Bistro & Coffee Chain",
    },
    clientType: {
      ar: "سلسلة مطاعم وكافيهات (٣ فروع)",
      en: "Specialty Coffee & Bistro Chain (3 Branches)",
    },
    location: { ar: "المعادي والتجمع والزمالك", en: "Maadi, New Cairo & Zamalek" },
    industrySlug: "fnb-hospitality",
    industryName: { ar: "المطاعم والكافيهات والضيافة", en: "F&B & Hospitality" },
    divisionSlugs: ["branding-creative", "media-production", "social-media-content", "web-ecommerce-martech"],
    accent: "rose",
    headlineMetric: "2.4x Direct Orders",
    headlineLabel: { ar: "نمو الطلبات المباشرة بدون عمولة", en: "Commission-Free Direct Orders" },
    summary: {
      ar: "تجديد الهوية البصرية وجلسات تصوير طعام شهية مع نظام منيو QR وطلب مباشر حوّل الزوار من تطبيقات التوصيل عالية العمولة لقناة الطلب الخاصة بالمطعم.",
      en: "Editorial brand refresh, crave-worthy food Reels, and a frictionless QR direct-ordering web flow shifted diners away from high-fee aggregators.",
    },
    challenge: {
      ar: "كان المطعم يخسر قرابة 25% من هامش الربح في عمولات تطبيقات التوصيل، مع تراجع زيارات منتصف الأسبوع في فرع المعادي.",
      en: "Aggregator commissions eroded 25% of order margin while mid-week dine-in footfall lagged.",
    },
    strategy: {
      ar: "أعدنا صياغة الهوية والتغليف، وأطلقنا حملات Geo-fencing حول مقار الشركات والجامعات بعروض غداء سريعة، ومنيو رقمي للطلب المباشر مربوط بالواتساب.",
      en: "Refreshed brand packaging, ran 3km geo-fenced lunch campaigns near business hubs, and launched a mobile-first direct ordering menu.",
    },
    metrics: [
      {
        label: { ar: "زيارات الفروع منتصف الأسبوع", en: "Mid-Week Dine-In Traffic" },
        before: { ar: "١٠٠٪ (الأساس)", en: "Baseline" },
        after: { ar: "+٦٨٪ نمو", en: "+68% Lift" },
        delta: "+68%",
      },
      {
        label: { ar: "الطلبات المباشرة بدون عمولة", en: "Direct Commission-Free Orders" },
        before: { ar: "١٨٪ من التوصيل", en: "18% share" },
        after: { ar: "٤٤٪ من التوصيل", en: "44% share" },
        delta: "2.4x",
      },
    ],
    deliverables: [
      { ar: "تحديث الهوية وتصميم التغليف والمنيو", en: "Brand Refresh, Packaging & Menu" },
      { ar: "جلسة تصوير Food Styling شهريًا", en: "Monthly Food Styling & Reels" },
      { ar: "منيو رقمي للطلب المباشر + Geo-Ads", en: "Direct Ordering Web Menu + Geo-Ads" },
    ],
    duration: { ar: "٤ أشهر", en: "4 Months" },
  },
  {
    slug: "10th-ramadan-industrial-export",
    title: {
      ar: "توليد ٣٨ طلب تصدير استراتيجي لمصنع تعبئة وتغليف بالعاشر من رمضان",
      en: "Generating 38 Export RFQs for a 10th of Ramadan Packaging Manufacturer",
    },
    clientType: {
      ar: "مصنع صناعات تغليف B2B",
      en: "Industrial Packaging B2B Manufacturer",
    },
    location: { ar: "العاشر من رمضان", en: "10th of Ramadan City" },
    industrySlug: "b2b-industrial",
    industryName: { ar: "الشركات والمصانع (B2B)", en: "B2B & Industrial" },
    divisionSlugs: ["strategy-research", "web-ecommerce-martech", "seo-geo", "performance-marketing"],
    accent: "indigo",
    headlineMetric: "38 Export RFQs",
    headlineLabel: { ar: "طلبات تسعير دولية مؤهلة", en: "Qualified Export RFQs" },
    summary: {
      ar: "تحويل الحضور الرقمي لمصنع تقليدي إلى منصة تصدير B2B احترافية بالإنجليزية والعربية مع حملات LinkedIn ABM وGoogle Search استهدفت مستوردين في الخليج وأوروبا.",
      en: "Transformed a traditional factory into an export-ready B2B powerhouse via a bilingual corporate portal, LinkedIn ABM, and international Google Search.",
    },
    challenge: {
      ar: "كان المصنع يعتمد على علاقات شخصية ومعارض سنوية فقط، وموقعه القديم لم يكن يعكس قدراته الإنتاجية أو شهادات الجودة للمستوردين.",
      en: "Over-reliance on annual trade fairs with an outdated site that failed to showcase ISO certifications and line capacity to GCC buyers.",
    },
    strategy: {
      ar: "أطلقنا موقعًا مؤسسيًا فائق السرعة بكتالوج مواصفات فنية قابل للتحميل، وفيديو جولة داخل خطوط الإنتاج، وحملات LinkedIn + Search لمديري المشتريات.",
      en: "Built a fast bilingual corporate showcase with downloadable technical datasheets, factory capability video, and LinkedIn + Google Search ABM.",
    },
    metrics: [
      {
        label: { ar: "طلبات التسعير الدولية (RFQs)", en: "Qualified Export RFQs" },
        before: { ar: "٣ / ربع سنة", en: "3 / quarter" },
        after: { ar: "٣٨ / ربع سنة", en: "38 / quarter" },
        delta: "12.6x",
      },
      {
        label: { ar: "عقود التصدير الجديدة الموقعة", en: "New Export Contracts Signed" },
        before: { ar: "١ عقد", en: "1 contract" },
        after: { ar: "٧ عقود جديدة", en: "7 contracts" },
        delta: "7.0x",
      },
    ],
    deliverables: [
      { ar: "موقع مؤسسي ثنائي اللغة + كتالوج رقمي", en: "Bilingual B2B Website & Spec Hub" },
      { ar: "فيلم تعريفي بخطوط الإنتاج", en: "Factory Capability Documentary Film" },
      { ar: "إعلانات LinkedIn & Google Search للتصدير", en: "GCC/EU LinkedIn & Search Campaigns" },
    ],
    duration: { ar: "٦ أشهر", en: "6 Months" },
  },
  {
    slug: "north-coast-summer-360-activation",
    title: {
      ar: "حملة صيف الساحل الشمالي 360°: دمج اللوحات الإعلانية مع المؤثرين والديجيتال",
      en: "North Coast Summer 360°: Bridging OOH Billboards, Creators & Digital Retargeting",
    },
    clientType: {
      ar: "علامة مشروبات ومأكولات استهلاكية FMCG",
      en: "Consumer Lifestyle & Beverage Brand (FMCG)",
    },
    location: { ar: "القاهرة — الساحل الشمالي", en: "Cairo & North Coast" },
    industrySlug: "fnb-hospitality",
    industryName: { ar: "المطاعم والكافيهات والضيافة", en: "F&B & Consumer FMCG" },
    divisionSlugs: ["offline-pr-events", "social-media-content", "media-production", "performance-marketing"],
    accent: "violet",
    headlineMetric: "14M+ Reach",
    headlineLabel: { ar: "وصول متكامل أونلاين وأوفلاين", en: "Integrated Online + OOH Reach" },
    summary: {
      ar: "ربط لوحات طريق الساحل والفعاليات الشاطئية بحملة تيك توك وإنستجرام مع ٢٠ صانع محتوى، مما رفع معدل البحث عن العلامة التجارية 310% في موسم الصيف.",
      en: "Synchronized Sahel highway OOH boards and beach activations with 20 lifestyle creators on TikTok/IG, driving a 310% branded search surge.",
    },
    challenge: {
      ar: "صعوبة اختراق سوق الصيف المزدحم في الساحل بميزانية متوسطة مقارنة بالشركات متعددة الجنسيات.",
      en: "Cutting through noisy North Coast summer clutter on a mid-market FMCG budget against global giants.",
    },
    strategy: {
      ar: "اخترنا نقاط OOH استراتيجية عند البوابات الرئيسية مقرونة بـ QR Codes لمسابقة صيفية، وتصوير لحظي مع صناع المحتوى وإعادة استهداف رقمية لزوار الساحل جغرافيًا.",
      en: "Booked high-dwell Sahel gate OOH boards with dynamic QR giveaways, rapid-turnaround creator Reels, and geo-fenced digital retargeting.",
    },
    metrics: [
      {
        label: { ar: "نمو البحث عن اسم البراند", en: "Branded Search Volume Lift" },
        before: { ar: "الأساس", en: "Baseline" },
        after: { ar: "+٣١٠٪", en: "+310%" },
        delta: "+310%",
      },
      {
        label: { ar: "نقاط البيع المضافة خلال الصيف", en: "New Retail POS Doors Added" },
        before: { ar: "٤٥ نقطة بيع", en: "45 doors" },
        after: { ar: "١٦٠ نقطة بيع", en: "160 doors" },
        delta: "3.5x",
      },
    ],
    deliverables: [
      { ar: "تخطيط وتصميم لوحات OOH + QR تفاعلي", en: "OOH Billboard Planning & QR Engine" },
      { ar: "إدارة فعالية شاطئية + تغطية إعلامية", en: "BTL Beach Activation & PR Coverage" },
      { ar: "حملة ٢٠ مؤثر + إعادة استهداف جغرافية", en: "20-Creator Campaign + Geo Retargeting" },
    ],
    duration: { ar: "موسم الصيف (٣ أشهر)", en: "Summer Season (3 Months)" },
  },
];

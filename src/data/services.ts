import type { ServiceDivision } from "./types";

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "div-01",
    slug: "strategy-research",
    code: "01",
    icon: "Compass",
    accent: "amber",
    name: {
      ar: "الاستراتيجية وأبحاث السوق",
      en: "Strategy & Market Research",
    },
    shortName: {
      ar: "الاستراتيجية والأبحاث",
      en: "Strategy & Research",
    },
    tagline: {
      ar: "خريطة نمو دقيقة مبنية على بيانات المستهلك المصري والمنافسين",
      en: "Precision growth roadmaps backed by Egyptian consumer & competitor intelligence",
    },
    summary: {
      ar: "نحوّل التخمين إلى خطة عمل واضحة بأرقام ومراحل زمنية. نحلل سلوك المشتري في مصر، ونحدد الفجوة التنافسية، ونصمم رحلة العميل من أول انطباع وحتى إعادة الشراء.",
      en: "We replace guesswork with measurable roadmaps. We dissect Egyptian buyer behavior, map competitive whitespace, and architect full-funnel customer journeys from discovery to retention.",
    },
    egyptInsight: {
      ar: "المستهلك المصري حساس جدًا للسعر والثقة؛ لذلك تبني استراتيجيتنا القيمة المضافة بوضوح قبل إطلاق أي جنيه في الإعلانات.",
      en: "Egyptian buyers are highly price-conscious and trust-driven; our strategies prove value and social proof before scaling ad spend.",
    },
    baseMonthlyEgp: 18000,
    timeline: {
      ar: "٢ – ٤ أسابيع لبناء الاستراتيجية الكاملة",
      en: "2–4 weeks for full go-to-market blueprint",
    },
    kpis: [
      { ar: "تحديد تكلفة الاستحواذ المستهدفة (Target CAC)", en: "Target CAC Modeling" },
      { ar: "خريطة تموضع تنافسي واضحة", en: "Competitive Positioning Clarity" },
      { ar: "توزيع الميزانيات حسب القنوات الأعلى عائدًا", en: "Channel Budget Allocation" },
    ],
    tools: ["Meta Audience Insights", "Google Trends EG", "Semrush", "Similarweb", "Hotjar", "Looker Studio"],
    subServices: [
      {
        title: { ar: "أبحاث السوق وتحليل المنافسين", en: "Market & Competitor Intelligence" },
        description: {
          ar: "دراسة عميقة لحصة المنافسين، تسعيرهم، رسائلهم الإعلانية، وقنوات استحواذهم في السوق المصري.",
          en: "Deep-dive audit of Egyptian competitors' pricing, ad messaging, traffic sources, and market gaps.",
        },
        deliverables: [
          { ar: "تقرير تحليل ٥-٨ منافسين رئيسيين", en: "5–8 Competitor Benchmark Dossier" },
          { ar: "خريطة التسعير والعروض التنافسية", en: "Pricing & Offer Matrix" },
        ],
      },
      {
        title: { ar: "بناء استراتيجية التسويق 360°", en: "360° Go-To-Market Strategy" },
        description: {
          ar: "خطة ربع سنوية وسنوية تربط كل فروع التسويق (المحتوى، الإعلانات، الـ SEO، والمبيعات) بهدف إيرادات واحد.",
          en: "Quarterly and annual growth plans aligning creative, paid media, SEO, and sales teams around one revenue target.",
        },
        deliverables: [
          { ar: "مصفوفة الأهداف والميزانيات الشهرية", en: "Monthly KPI & Budget Matrix" },
          { ar: "خطة إطلاق المنتجات والفروع الجديدة", en: "Launch & Expansion Playbook" },
        ],
      },
      {
        title: { ar: "شخصيات المشترين ورحلة العميل", en: "Buyer Personas & Funnel Mapping" },
        description: {
          ar: "رسم دقيق لشرائح الجمهور في القاهرة والإسكندرية والمحافظات ودوافع الشراء والاعتراضات المتوقعة.",
          en: "Detailed segmentation across Cairo, Alex, and governorates covering triggers, objections, and closing channels.",
        },
        deliverables: [
          { ar: "بطاقات شخصيات العملاء (Personas)", en: "Segmented Buyer Persona Cards" },
          { ar: "خريطة القمع البيعي (Funnel Architecture)", en: "Full-Funnel Conversion Blueprint" },
        ],
      },
      {
        title: { ar: "استشارات النمو والتموضع", en: "Growth & Brand Positioning Consulting" },
        description: {
          ar: "جلسات استشارية أسبوعية مع الإدارة التنفيذية لضبط العروض، باقات الأسعار، ومعدلات التحويل.",
          en: "Executive growth sprints to refine offer packaging, unit economics, and sales-marketing alignment.",
        },
        deliverables: [
          { ar: "خطة تسريع المبيعات لـ ٩٠ يومًا", en: "90-Day Revenue Acceleration Plan" },
          { ar: "مراجعة دورية لأداء المبيعات والتسويق", en: "Bi-Weekly Executive Growth Reviews" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل أحتاج للاستراتيجية قبل بدء الإعلانات الممولة؟",
          en: "Do I need a strategy before running paid ads?",
        },
        answer: {
          ar: "نعم، لأن إطلاق إعلانات بدون تحديد عرض واضح وجمهور دقيق ورسالة مقنعة يؤدي لحرق الميزانية. نختصر عليك شهورًا من التجربة الخاطئة خلال أول أسبوعين.",
          en: "Yes—running ads without validated offers, audience segmentation, and messaging burns budget. Our 2-week sprint prevents months of costly trial and error.",
        },
      },
      {
        question: {
          ar: "هل تشمل الدراسة خطة تسعير وعروض للسوق المصري؟",
          en: "Does research cover pricing and offer design for Egypt?",
        },
        answer: {
          ar: "بالتأكيد، نراجع حساسية السعر في فئتك ونقترح هيكلة باقات أو عروض تقسيط وخصومات ترفع معدل إغلاق الصفقات.",
          en: "Absolutely. We analyze local price elasticity and design bundles, installment hooks, or value-adds that boost closing rates.",
        },
      },
      {
        question: {
          ar: "ما هي المخرجات التي أستلمها في نهاية المرحلة؟",
          en: "What concrete deliverables do we receive?",
        },
        answer: {
          ar: "تستلم ملف Strategy Deck متكامل، جدول توزيع الميزانيات، شخصيات العملاء، وخطة تنفيذية جاهزة للتطبيق فورًا.",
          en: "You receive a comprehensive Strategy Deck, budget allocation sheet, buyer personas, and a week-by-week execution calendar.",
        },
      },
    ],
  },
  {
    id: "div-02",
    slug: "branding-creative",
    code: "02",
    icon: "Palette",
    accent: "rose",
    name: {
      ar: "العلامات التجارية والهوية البصرية",
      en: "Branding & Creative Identity",
    },
    shortName: {
      ar: "الهوية والبراندنج",
      en: "Branding & Creative",
    },
    tagline: {
      ar: "هوية بصرية ولفظية تفرض هيبتك وتجعلك الاختيار الأول أمام المنافسين",
      en: "Distinctive visual and verbal identities engineered to command trust and premium pricing",
    },
    summary: {
      ar: "البراند القوي بيبيع بأعلى سعر وأقل تكلفة إعلانات. نصمم هويات متكاملة تبدأ من القصة والاسم ونبرة الصوت، مرورًا بالشعار ودليل الهوية، وحتى التغليف والمطبوعات.",
      en: "Strong brands convert cheaper and sell at higher margins. We craft complete identities from naming and tone of voice to visual systems, packaging, and campaign art direction.",
    },
    egyptInsight: {
      ar: "السوق المصري مزدحم بالهويات المتشابهة؛ الهوية الاحترافية الموحدة بالعربي والإنجليزي ترفع ثقة العميل من النظرة الأولى وتخفض تكلفة الإقناع.",
      en: "Egyptian categories are crowded with lookalike visuals; a cohesive bilingual identity builds instant credibility and lowers acquisition friction.",
    },
    baseMonthlyEgp: 22000,
    timeline: {
      ar: "٣ – ٥ أسابيع للهوية البصرية المتكاملة",
      en: "3–5 weeks for complete brand identity",
    },
    kpis: [
      { ar: "نسبة تذكر العلامة التجارية (Brand Recall)", en: "Brand Recall & Recognition" },
      { ar: "ارتفاع معدل النقر على الإعلانات (CTR)", en: "Creative CTR Uplift" },
      { ar: "توحيد الهوية عبر كل نقاط التواصل", en: "100% Cross-Channel Consistency" },
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "After Effects", "Blender 3D"],
    subServices: [
      {
        title: { ar: "التسمية واستراتيجية العلامة ونبرة الصوت", en: "Brand Strategy, Naming & Tone of Voice" },
        description: {
          ar: "ابتكار اسم تجاري سهل النطق بالعربي والإنجليزي، وبناء شخصية البراند وطريقة حديثه مع الجمهور المصري.",
          en: "Memorable bilingual naming, brand archetypes, messaging pillars, and Arabic/English tone of voice guidelines.",
        },
        deliverables: [
          { ar: "ملف استراتيجية البراند والرسائل", en: "Brand Positioning & Messaging Guide" },
          { ar: "دليل نبرة الصوت (عربي / إنجليزي)", en: "Bilingual Tone of Voice Playbook" },
        ],
      },
      {
        title: { ar: "تصميم الشعار والهوية البصرية الكاملة", en: "Logo & Visual Identity Systems" },
        description: {
          ar: "تصميم شعار مرن وعصري، نظام الألوان، الخطوط العربية واللاتينية، والأنماط البصرية المميزة.",
          en: "Scalable logo marks, bespoke color palettes, Arabic & Latin typography systems, and signature graphic patterns.",
        },
        deliverables: [
          { ar: "دليل الهوية الإرشادي (Brand Book)", en: "Comprehensive Brand Guidelines PDF" },
          { ar: "ملفات مفتوحة المصدر لكل الاستخدامات", en: "Print & Digital Master Source Files" },
        ],
      },
      {
        title: { ar: "تصميم التغليف والمنتجات والمطبوعات", en: "Packaging & Print Collateral" },
        description: {
          ar: "تصميم عبوات المنتجات الجاهزة للطباعة والتنفيذ، البروشورات، الكتالوجات، وملفات تعريف الشركات.",
          en: "Shelf-ready packaging dielines, corporate profiles, retail bags, menus, and trade show collateral.",
        },
        deliverables: [
          { ar: "ملفات طباعة دقيقة CMYK جاهزة للمطبعة", en: "Press-Ready CMYK Dielines" },
          { ar: "نماذج ثلاثية الأبعاد واقعية (3D Mockups)", en: "Photorealistic 3D Packaging Mockups" },
        ],
      },
      {
        title: { ar: "إعادة بناء وتطوير الهويات (Rebranding)", en: "Brand Refresh & Rebranding" },
        description: {
          ar: "تحديث مظهر الشركات العريقة في مصر لتواكب الجيل الجديد والتوسع الإقليمي دون فقدان ثقة العملاء القدامى.",
          en: "Modernizing established Egyptian companies for next-gen digital audiences and regional expansion.",
        },
        deliverables: [
          { ar: "خطة إطلاق الهوية الجديدة", en: "Rebrand Rollout Roadmap" },
          { ar: "قوالب السوشيال ميديا والعروض التقديمية", en: "Social & Pitch Deck Templates" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل التصميم يراعي اللغة العربية والإنجليزية معًا؟",
          en: "Do you design bilingual Arabic and English identities?",
        },
        answer: {
          ar: "نعم، كل شعار وهوية نصممها تأتي بتوازن بصري مدروس للخط العربي والإنجليزي معًا لتعمل بسلاسة على الويب والتغليف والمطبوعات.",
          en: "Yes, every logo and typography system is balanced for both Arabic and English across digital, print, and packaging.",
        },
      },
      {
        question: {
          ar: "كم جولة تعديلات متاحة أثناء التصميم؟",
          en: "How many revision rounds are included?",
        },
        answer: {
          ar: "نقدم ٣ اتجاهات إبداعية أولية مبنية على الاستراتيجية، مع ٣ جولات تعديل تفصيلية على الاتجاه المختار حتى الوصول للنتيجة المثالية.",
          en: "We present 3 strategic creative directions followed by up to 3 refinement rounds on your chosen direction.",
        },
      },
      {
        question: {
          ar: "هل تساعدون في الإشراف على الطباعة في مصر؟",
          en: "Do you support print production supervision in Egypt?",
        },
        answer: {
          ar: "نعم، نسلم ملفات مضبوطة فنيًا للمطابع ونراجع عينات الألوان (Color Proofs) لضمان خروج التغليف والمطبوعات بأعلى جودة.",
          en: "Yes, we deliver print-spec dielines and coordinate color proofs with vetted Egyptian print houses.",
        },
      },
    ],
  },
  {
    id: "div-03",
    slug: "performance-marketing",
    code: "03",
    icon: "TrendingUp",
    accent: "emerald",
    name: {
      ar: "التسويق بالأداء والإعلانات الممولة",
      en: "Performance & Media Buying",
    },
    shortName: {
      ar: "الإعلانات والأداء",
      en: "Performance Media",
    },
    tagline: {
      ar: "كل جنيه إعلاني محسوب بعائد ملموس: مبيعات، عملاء مؤهلين، وتوسع مستمر",
      en: "Every EGP tracked to measurable pipeline, ROAS, and qualified lead velocity",
    },
    summary: {
      ar: "لا نبيع مشاهدات وهمية؛ ندير حملات إعلانية احترافية على Meta وTikTok وGoogle وLinkedIn مرتبطة بنظام تتبع دقيق (CAPI وGA4) ولوحة تقارير حية تراقب العائد على الإنفاق لحظة بلحظة.",
      en: "Zero vanity metrics. We engineer high-ROI media buying across Meta, TikTok, Google, and LinkedIn backed by server-side tracking (CAPI, GA4) and live revenue dashboards.",
    },
    egyptInsight: {
      ar: "مع ارتفاع تكلفة الإعلانات في مصر، السر لم يعد في الاستهداف فقط، بل في قوة الرسالة الإعلانية (Creative Testing) وجودة الـ Funnel والربط مع الـ CRM.",
      en: "As Egyptian CPMs rise, winning requires relentless creative testing, localized offers, and tight CRM lead-quality feedback loops.",
    },
    baseMonthlyEgp: 20000,
    timeline: {
      ar: "إطلاق الحملات خلال ٧ أيام + تحسين يومي",
      en: "Campaign launch within 7 days + daily optimization",
    },
    kpis: [
      { ar: "العائد على الإنفاق الإعلاني (ROAS)", en: "Return on Ad Spend (ROAS)" },
      { ar: "تكلفة العميل المؤهل (Cost Per Qualified Lead)", en: "Cost Per Qualified Lead (CPQL)" },
      { ar: "تكلفة الاستحواذ (CAC) ومعدل التحويل", en: "Acquisition Cost & Funnel CVR" },
    ],
    tools: ["Meta Ads Manager", "TikTok Ads", "Google Ads", "LinkedIn Campaign Manager", "GA4", "GTM & Meta CAPI"],
    subServices: [
      {
        title: { ar: "إعلانات ميتا وتيك توك وسناب شات", en: "Paid Social (Meta, TikTok, Snap, LinkedIn)" },
        description: {
          ar: "هيكلة حملات متكاملة (Prospecting & Retargeting) مع اختبارات A/B أسبوعية للكريتيف والرسائل.",
          en: "Full-funnel paid social campaigns with structured prospecting, retargeting, and weekly creative split-testing.",
        },
        deliverables: [
          { ar: "هيكلة حملات متعددة المراحل", en: "Multi-Stage Funnel Ad Architecture" },
          { ar: "تقرير أسبوعي بأفضل الإعلانات والجمهور", en: "Weekly Creative & Audience Winners Report" },
        ],
      },
      {
        title: { ar: "إعلانات جوجل ويوتيوب", en: "Google Search, Shopping & YouTube Ads" },
        description: {
          ar: "اصطياد العملاء الباحثين عن خدمتك أو منتجك لحظة قرار الشراء عبر محرك بحث جوجل ويوتيوب.",
          en: "Capture high-intent Egyptian searchers at the exact moment of purchase intent via Search, PMax, and YouTube.",
        },
        deliverables: [
          { ar: "هيكلة كلمات بحثية دقيقة (عربي/إنجليزي)", en: "Bilingual High-Intent Keyword Architecture" },
          { ar: "فلترة الكلمات السلبية لمنع الهدر", en: "Negative Keyword Waste Shield" },
        ],
      },
      {
        title: { ar: "أنظمة التتبع والتحليلات المتقدمة", en: "Server-Side Tracking & Attribution" },
        description: {
          ar: "إعداد GA4 وGoogle Tag Manager وMeta Conversions API لقياس المبيعات الفعلية بدقة تتجاوز قيود المتصفحات.",
          en: "Clean GA4, GTM, and Meta CAPI setup so ad algorithms optimize for real closed purchases and qualified leads.",
        },
        deliverables: [
          { ar: "ربط CAPI وEnhanced Conversions", en: "CAPI & Enhanced Conversions Integration" },
          { ar: "لوحة تقارير Looker Studio حية ٢٤/٧", en: "Live 24/7 Looker Studio KPI Dashboard" },
        ],
      },
      {
        title: { ar: "تحسين جودة الليدز والربط مع المبيعات", en: "Lead Quality & Sales Feedback Loops" },
        description: {
          ar: "تحليل أسباب رفض أو قبول العملاء مع فريق مبيعاتك لتوجيه الخوارزميات نحو العملاء القادرين على الشراء.",
          en: "Syncing offline CRM close rates back into ad platforms to eliminate junk leads and scale high-ticket buyers.",
        },
        deliverables: [
          { ar: "تصفية الليدز بأسئلة تأهيل ذكية", en: "Lead Qualification Form Architecture" },
          { ar: "مراجعة جودة الليدز كل أسبوعين", en: "Bi-Weekly Sales & Lead Quality Audit" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل تشمل أتعاب الإدارة ميزانية الإعلانات نفسها؟",
          en: "Does the management fee include ad spend?",
        },
        answer: {
          ar: "لا، ميزانية الإعلانات تُدفع مباشرة للمنصات (أو من خلال حسابك الإعلاني بشفافية 100%)، وأتعابنا تخص التخطيط والإدارة والتحسين والتقارير.",
          en: "No—ad spend is paid directly to Meta/Google/TikTok from your own ad account with 100% transparency.",
        },
      },
      {
        question: {
          ar: "ما هو الحد الأدنى المقترح لميزانية الإعلانات في مصر؟",
          en: "What minimum monthly ad budget do you recommend in Egypt?",
        },
        answer: {
          ar: "تختلف حسب القطاع؛ تبدأ عادة من ١٥–٢٥ ألف جنيه شهريًا للمتاجر والعيادات، ومن ٥٠ ألف جنيه فأكثر لقطاع العقارات والمنافسة العالية.",
          en: "Typically starting at 15K–25K EGP/month for SMEs & clinics, and 50K+ EGP/month for competitive sectors like real estate.",
        },
      },
      {
        question: {
          ar: "متى أبدأ ألاحظ تحسنًا حقيقيًا في النتائج؟",
          en: "How soon do we see measurable improvement?",
        },
        answer: {
          ar: "أول ١٤ يومًا مخصصة للتعلم والاختبار، وبنهاية الشهر الأول تستقر تكلفة العميل ونبدأ في التوسع (Scaling) في الحملات الرابحة.",
          en: "Days 1–14 focus on data learning and creative testing; by week 4, winning angles are scaled for stable ROAS/CPL.",
        },
      },
    ],
  },
  {
    id: "div-04",
    slug: "social-media-content",
    code: "04",
    icon: "MessageSquareShare",
    accent: "sky",
    name: {
      ar: "إدارة السوشيال ميديا وصناعة المحتوى",
      en: "Social Media, Content & Influencers",
    },
    shortName: {
      ar: "السوشيال والمحتوى",
      en: "Social & Content",
    },
    tagline: {
      ar: "محتوى يتكلم بلهجة المصريين ويبني مجتمعًا يثق في براندك ويشتري منك",
      en: "Culturally fluent Arabic & English storytelling that builds loyal communities and drives DMs",
    },
    summary: {
      ar: "ندير حضورك اليومي على فيسبوك، إنستجرام، تيك توك، ولينكدإن بخطط محتوى مدروسة، وتصميمات وفيديوهات قصيرة، وإدارة احترافية للتعليقات والرسائل، وحملات مؤثرين ومحتوى UGC موثوق.",
      en: "End-to-end management across Facebook, Instagram, TikTok, and LinkedIn—combining sharp Egyptian Arabic & English copy, community moderation, UGC creators, and WhatsApp retention.",
    },
    egyptInsight: {
      ar: "في مصر، ٦٠٪+ من قرارات الشراء تمر عبر التعليقات ورسائل الصفحات وواتساب؛ سرعة الرد واحترافية الأسلوب تصنع الفارق بين عميل ضائع وصفقة مؤكدة.",
      en: "In Egypt, buying decisions happen in DMs, comments, and WhatsApp threads; rapid, empathetic moderation directly lifts conversion.",
    },
    baseMonthlyEgp: 16000,
    timeline: {
      ar: "خطة محتوى شهرية تسلم قبل بداية كل شهر",
      en: "Monthly content calendars approved ahead of schedule",
    },
    kpis: [
      { ar: "نمو التفاعل الحقيقي والمشاركات (Engagement)", en: "Organic Engagement & Share Rate" },
      { ar: "عدد الاستفسارات والرسائل الواردة (Inbound DMs)", en: "Inbound DM & WhatsApp Conversations" },
      { ar: "معدل سرعة الرد على العملاء", en: "Sub-15 Min Community Response SLA" },
    ],
    tools: ["Meta Business Suite", "TikTok Creative Center", "Sprout Social", "Notion", "WhatsApp Business API"],
    subServices: [
      {
        title: { ar: "التخطيط الاستراتيجي وكتابة المحتوى", en: "Editorial Calendars & Bilingual Copywriting" },
        description: {
          ar: "كتابة محتوى يجمع بين العامية المصرية الذكية والفصحى العصرية والإنجليزية الاحترافية حسب جمهورك.",
          en: "Engaging content pillars blending relatable Egyptian Arabic, crisp MSA, and polished English tailored to your audience.",
        },
        deliverables: [
          { ar: "خطة محتوى شهرية (١٢ – ٢٤ منشور/ريل)", en: "Monthly Calendar (12–24 Posts & Reels)" },
          { ar: "تصميمات ثابتة وكاروسيل احترافية", en: "Custom Static & Carousel Designs" },
        ],
      },
      {
        title: { ar: "إدارة المجتمع والرد على الرسائل", en: "Community Management & DM Sales" },
        description: {
          ar: "فريق مخصص للرد على الكومنتات والرسائل بأسلوب بيعي لبق وتحويل المهتمين لفريق المبيعات فورًا.",
          en: "Trained moderators handling comments and inbox inquiries with consultative scripts that qualify and route buyers.",
        },
        deliverables: [
          { ar: "دليل ردود واعتراضات مخصص للبراند", en: "Brand Objection-Handling Playbook" },
          { ar: "تقرير أسبوعي بمشاعر الجمهور وأسئلته", en: "Weekly Audience Sentiment Summary" },
        ],
      },
      {
        title: { ar: "التسويق عبر المؤثرين وصناع المحتوى (UGC)", en: "Influencer & UGC Creator Campaigns" },
        description: {
          ar: "اختيار المؤثرين الحقيقيين في مصر بعناية (بعيدًا عن المتابعين الوهميين) وإنتاج فيديوهات تجارب واقعية UGC.",
          en: "Data-vetted Egyptian influencers and authentic UGC creators who deliver relatable reviews that convert in ads.",
        },
        deliverables: [
          { ar: "ترشيح وتعاقد مع قائمة المؤثرين", en: "Vetted Creator Shortlist & Contracting" },
          { ar: "فيديوهات UGC جاهزة للاستخدام الإعلاني", en: "Ad-Ready UGC Video Assets" },
        ],
      },
      {
        title: { ar: "حملات الواتساب والبريد الإلكتروني", en: "WhatsApp, SMS & Email Retention" },
        description: {
          ar: "إعادة تنشيط قاعدة بيانات عملائك القدامى بعروض موسمية ذكية (رمضان، البلاك فرايداي، الصيف) بدون إزعاج.",
          en: "Automated seasonal & lifecycle broadcasts on WhatsApp and email to turn past buyers into repeat revenue.",
        },
        deliverables: [
          { ar: "سلاسل رسائل ترحيب وإعادة شراء", en: "Automated Lifecycle & Winback Flows" },
          { ar: "تقسيم قاعدة العملاء حسب الاهتمام", en: "Customer Database Segmentation" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل تشمل الخدمة التصميمات والريلز معًا؟",
          en: "Are both static designs and short-form Reels included?",
        },
        answer: {
          ar: "نعم، كل باقة سوشيال ميديا تجمع بين التصميمات الإبداعية والـ Reels والمحتوى التفاعلي المتوافق مع خوارزميات 2026.",
          en: "Yes, every social retainer balances high-craft graphics, carousels, and short-form Reels optimized for organic reach.",
        },
      },
      {
        question: {
          ar: "كيف تختارون المؤثرين المناسبين في مصر؟",
          en: "How do you vet influencers in Egypt?",
        },
        answer: {
          ar: "نفحص ديموغرافية المتابعين، نسبة التفاعل الحقيقي، والمصداقية، ونربط كل مؤثر بكود خصم أو رابط تتبع لقياس مبيعاته الفعلية.",
          en: "We audit audience demographics, real engagement ratios, and track actual conversions via UTM links and promo codes.",
        },
      },
      {
        question: {
          ar: "هل نراجع المحتوى قبل النشر؟",
          en: "Do we approve content before it goes live?",
        },
        answer: {
          ar: "طبعًا، لا يُنشر أي منشور إلا بعد اعتمادك الكامل للخطة الشهرية والتصميمات عبر نظام مراجعة منظم.",
          en: "Always. Nothing publishes without your sign-off via our structured monthly approval workflow.",
        },
      },
    ],
  },
  {
    id: "div-05",
    slug: "media-production",
    code: "05",
    icon: "Clapperboard",
    accent: "violet",
    name: {
      ar: "الإنتاج الفني والمرئي",
      en: "Media Production Studio",
    },
    shortName: {
      ar: "الإنتاج الفني",
      en: "Media Production",
    },
    tagline: {
      ar: "صورة سينمائية وفيديوهات قصيرة توقف التمرير وتضاعف جاذبية منتجك",
      en: "Scroll-stopping commercial films, Reels, and studio photography built to convert",
    },
    summary: {
      ar: "الفيديو القصير هو الملك بلا منازع في مصر. استوديو الإنتاج لدينا يتولى كل شيء من كتابة السكريبت والستوري بورد، للتصوير الميداني أو داخل الاستوديو، والمونتاج وتلوين الفيديو والموشن جرافيك 2D/3D.",
      en: "Short-form video dominates Egyptian attention. Our in-house production unit handles scripting, storyboarding, studio/on-location shoots, color grading, and 2D/3D motion graphics.",
    },
    egyptInsight: {
      ar: "الفيديوهات الطبيعية السريعة الإيقاع بأول ٣ ثوانٍ جاذبة (Hook) تحقق تكلفة مشاهدة ونقرة أقل بنسبة 40% مقارنة بالتصاميم الثابتة في مصر.",
      en: "Fast-paced native videos with a sharp 3-second Egyptian Arabic hook reduce CPC by up to 40% compared to static creatives.",
    },
    baseMonthlyEgp: 25000,
    timeline: {
      ar: "٧ – ١٤ يومًا من السكريبت للتسليم النهائي",
      en: "7–14 days from script to final master delivery",
    },
    kpis: [
      { ar: "نسبة الاحتفاظ بأول ٣ ثوانٍ (Hook Rate)", en: "3-Second Video Hook Rate" },
      { ar: "معدل إكمال المشاهدة (Hold Rate)", en: "Average Watch & Hold Rate" },
      { ar: "تحسن معدل النقر والتحويل الإعلاني", en: "Video Ad CTR & Conversion Uplift" },
    ],
    tools: ["Sony Cinema Line", "DaVinci Resolve", "Premiere Pro", "After Effects", "Cinema 4D", "Drone 4K"],
    subServices: [
      {
        title: { ar: "إنتاج الريلز وإعلانات تيك توك عالية التحويل", en: "High-Converting Reels & TikTok Ads" },
        description: {
          ar: "تصوير وإخراج باقات شهرية من الفيديوهات القصيرة المصممة خصيصًا للإعلانات والانتشار السريع.",
          en: "Batch-produced vertical videos scripted specifically with direct-response hooks, demos, and clear CTAs.",
        },
        deliverables: [
          { ar: "يوم تصوير متكامل + ٨ إلى ١٥ فيديو", en: "Full Shoot Day + 8–15 Edited Reels" },
          { ar: "نسخ بأكثر من Hook لاختبار الإعلانات", en: "Multi-Hook Variations for Ad Testing" },
        ],
      },
      {
        title: { ar: "التصوير الفوتوغرافي المتخصص", en: "Commercial, Food, Product & Real Estate Photography" },
        description: {
          ar: "جلسات تصوير احترافية للمنتجات، المطاعم والكافيهات، الأزياء، العقارات (بما فيها الدرون)، والعيادات.",
          en: "Editorial photography for e-commerce products, F&B styling, fashion lookbooks, architecture, and drone footage.",
        },
        deliverables: [
          { ar: "صور معدلة بدقة عالية للويب والطباعة", en: "Retouched High-Res Web & Print Assets" },
          { ar: "معالجة إضاءة وألوان احترافية", en: "Studio Lighting & Color Grading" },
        ],
      },
      {
        title: { ar: "الأفلام الإعلانية والموشن جرافيك 2D/3D", en: "Brand Films & 2D/3D Motion Graphics" },
        description: {
          ar: "فيديوهات تعريفية للشركات والمصانع والتطبيقات، وأنيميشن ثلاثي الأبعاد يشرح المزايا المعقدة ببساطة.",
          en: "Corporate brand films, explainer animations, and photorealistic 3D product renders.",
        },
        deliverables: [
          { ar: "فيديو رئيسي 4K مع نسخ قصيرة للسوشيال", en: "4K Master Film + Social Cutdowns" },
          { ar: "تعليق صوتي احترافي عربي وإنجليزي", en: "Pro Arabic & English Voiceover" },
        ],
      },
      {
        title: { ar: "إنتاج البودكاست والمحتوى التثقيفي", en: "Podcast & Executive Thought-Leadership" },
        description: {
          ar: "تصوير حلقات بودكاست ومقاطع للمؤسسين والأطباء والخبراء لبناء سلطة معرفية وثقة هائلة في السوق.",
          en: "Multi-cam podcast & founder video production clipped into high-authority micro-content.",
        },
        deliverables: [
          { ar: "إعداد ديكور وإضاءة وصوت سينمائي", en: "Multi-Cam Studio Audio & Lighting Setup" },
          { ar: "٢٠ مقطع قصير من كل حلقة", en: "20 Micro-Clips Extracted Per Episode" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل تقومون بالتصوير خارج القاهرة؟",
          en: "Do you shoot outside Cairo?",
        },
        answer: {
          ar: "نعم، فريق الإنتاج لدينا يتحرك بانتظام للتصوير في الإسكندرية، الساحل الشمالي، العين السخنة، العاشر من رمضان، والمدن الصناعية.",
          en: "Yes, our production crews regularly shoot across Alexandria, North Coast, Ain Sokhna, 10th of Ramadan, and Upper Egypt.",
        },
      },
      {
        question: {
          ar: "هل توفرون الموديلز ومواقع التصوير؟",
          en: "Do you handle casting, models, and locations?",
        },
        answer: {
          ar: "نعم، نتولى الإنتاج التنفيذي بالكامل: ترشيح الموديلز، المعلقين الصوتيين، مواقع التصوير، والأزياء والإكسسوارات.",
          en: "Yes, we manage full executive production including talent casting, voiceover artists, styling, and studio/location scouting.",
        },
      },
      {
        question: {
          ar: "هل أستلم الفيديوهات بأكثر من مقاس؟",
          en: "Do we get multiple aspect ratios?",
        },
        answer: {
          ar: "نعم، نسلم نسخًا طولية 9:16 للريلز وتيك توك ونسخًا أفقية 16:9 أو مربعة 1:1 للموقع ويوتيوب وفيسبوك.",
          en: "Yes, deliverables are exported in 9:16 vertical, 1:1/4:5 feed, and 16:9 widescreen formats as needed.",
        },
      },
    ],
  },
  {
    id: "div-06",
    slug: "seo-geo",
    code: "06",
    icon: "SearchCheck",
    accent: "cyan",
    name: {
      ar: "تحسين محركات البحث والظهور الذكي (SEO & GEO)",
      en: "SEO, Local Maps & AI Search (GEO)",
    },
    shortName: {
      ar: "السيو والبحث الذكي",
      en: "SEO & GEO",
    },
    tagline: {
      ar: "تصدر نتائج جوجل وخرائط مصر وإجابات ChatGPT لجذب عملاء مجانيين بنية شراء عالية",
      en: "Rank #1 on Google Egypt, Maps, and AI search engines for compounding zero-CPC traffic",
    },
    summary: {
      ar: "٩٦٪ من عمليات البحث في مصر تمر عبر جوجل، ومع انتشار أدوات الذكاء الاصطناعي أصبح الظهور في إجابات ChatGPT وGoogle AI ضرورة. نبني لك أصول بحثية مستدامة تقلل اعتمادك الدائم على الإعلانات الممولة.",
      en: "Google drives ~96% of Egyptian search traffic, while AI assistants shape discovery. We combine Technical SEO, Arabic/English content authority, Google Maps Local SEO, and GEO optimization.",
    },
    egyptInsight: {
      ar: "تُعد خرائط جوجل (Local SEO) كنزًا مهملًا في مصر للعيادات والمطاعم والشركات؛ تصدر أول ٣ نتائج محلية يحقق مكالمات مجانية يومية جاهزة للشراء.",
      en: "Google Business Profile (Local SEO) is heavily under-optimized in Egypt; ranking Top 3 in Cairo/Alex Maps generates daily high-intent calls at zero ad cost.",
    },
    baseMonthlyEgp: 15000,
    timeline: {
      ar: "نتائج Local SEO خلال ٤ أسابيع — ونمو عضوي تراكمي خلال ٣–٦ أشهر",
      en: "Local SEO gains in 4 weeks; compounding organic growth in 3–6 months",
    },
    kpis: [
      { ar: "الظهور في المراكز الـ ٣ الأولى لكلمات الشراء", en: "Top-3 Commercial Keyword Rankings" },
      { ar: "نمو الزيارات العضوية المجانية (Organic Traffic)", en: "Monthly Organic Traffic Growth" },
      { ar: "المكالمات وطلبات الاتجاهات من خرائط جوجل", en: "Google Maps Calls & Direction Requests" },
    ],
    tools: ["Google Search Console", "Ahrefs", "Semrush", "Screaming Frog", "Schema.org JSON-LD", "Google Business Profile"],
    subServices: [
      {
        title: { ar: "السيو التقني وتحسين البنية (Technical SEO)", en: "Technical SEO & Core Web Vitals" },
        description: {
          ar: "إصلاح مشاكل الأرشفة، تسريع الموقع على شبكات الموبايل المصرية، وهيكلة البيانات (Structured Data).",
          en: "Fixing crawlability, speed on Egyptian mobile networks, hreflang for AR/EN, and rich Schema markup.",
        },
        deliverables: [
          { ar: "تقرير فحص تقني شامل + خطة إصلاح", en: "120-Point Technical Audit & Fixes" },
          { ar: "ربط Structured Data & Sitemaps", en: "JSON-LD Schema & Indexing Setup" },
        ],
      },
      {
        title: { ar: "السيو المحلي وخرائط جوجل (Local SEO)", en: "Local SEO & Google Maps Dominance" },
        description: {
          ar: "تهيئة حسابات Google Business Profile لكل فروعك في القاهرة والإسكندرية والمحافظات وإدارة التقييمات.",
          en: "Optimizing Google Maps listings across Cairo, Giza, and Alexandria branches to capture 'near me' buyers.",
        },
        deliverables: [
          { ar: "تحسين كامل لملف خرائط جوجل", en: "Complete GBP Optimization & Citations" },
          { ar: "استراتيجية زيادة التقييمات الإيجابية", en: "Automated Customer Review Engine" },
        ],
      },
      {
        title: { ar: "التسويق بالمحتوى وبناء الروابط", en: "Bilingual Content SEO & Authority Links" },
        description: {
          ar: "كتابة مقالات وصفحات خدمات متوافقة مع نية الباحث المصري بالعربي والإنجليزي وبناء روابط خلفية موثوقة.",
          en: "Search-intent Arabic and English content hubs paired with high-authority regional PR backlinks.",
        },
        deliverables: [
          { ar: "٤ – ٨ مقالات أو صفحات محسنة شهريًا", en: "4–8 SEO Pillar Pages/Articles Monthly" },
          { ar: "خريطة الكلمات المفتاحية للبحث التجاري", en: "Commercial Keyword Intent Map" },
        ],
      },
      {
        title: { ar: "الظهور في محركات الذكاء الاصطناعي (GEO/AEO)", en: "Generative Engine Optimization (GEO)" },
        description: {
          ar: "تهيئة موقعك وبياناتك لترشيح علامتك التجارية داخل إجابات ChatGPT وGemini وGoogle AI Overviews.",
          en: "Structuring brand entities, citations, and authoritative Q&As so ChatGPT, Gemini, and AI Overviews recommend your brand.",
        },
        deliverables: [
          { ar: "بناء كيان العلامة التجارية (Entity SEO)", en: "Brand Entity & Citation Graph" },
          { ar: "مراقبة الظهور في توصيات الذكاء الاصطناعي", en: "AI Mention & Citation Tracking" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "كم يستغرق السيو ليأتي بنتائج ملموسة؟",
          en: "How long does SEO take to show ROI?",
        },
        answer: {
          ar: "نتائج خرائط جوجل وإصلاحات التحويل تظهر خلال ٣–٦ أسابيع، بينما تصدر الكلمات التنافسية الكبرى يحتاج عادة من ٣ إلى ٦ أشهر من العمل المنتظم ويستمر أثره لسنوات.",
          en: "Local Maps & technical quick wins show results within 3–6 weeks; competitive commercial rankings compound over 3–6 months and deliver long-term free traffic.",
        },
      },
      {
        question: {
          ar: "هل يدعم السيو المواقع ثنائية اللغة عربي وإنجليزي؟",
          en: "Can you optimize bilingual AR/EN websites?",
        },
        answer: {
          ar: "نعم، نضبط وسوم hreflang ونبحث كلمات البحث الفعلية للمستخدم المصري في اللغتين لأن سلوك البحث بالعربي يختلف تمامًا عن الإنجليزي.",
          en: "Yes, we configure proper hreflang architecture and run separate Arabic and English keyword research—because Egyptian search behavior differs per language.",
        },
      },
      {
        question: {
          ar: "ما الفرق بين SEO وGEO؟",
          en: "What is the difference between SEO and GEO?",
        },
        answer: {
          ar: "الـ SEO يضعك في أول نتائج جوجل، أما الـ GEO فيجعل أنظمة الذكاء الاصطناعي مثل ChatGPT وGoogle AI تذكر اسم شركتك كأفضل ترشيح للمستخدم.",
          en: "SEO ranks your links on Google Search; GEO ensures AI engines like ChatGPT and Google AI Overviews cite and recommend your brand directly.",
        },
      },
    ],
  },
  {
    id: "div-07",
    slug: "web-ecommerce-martech",
    code: "07",
    icon: "Code2",
    accent: "orange",
    name: {
      ar: "تطوير الويب والمتاجر والأتمتة (MarTech)",
      en: "Web, E-Commerce & MarTech Automation",
    },
    shortName: {
      ar: "الويب والمتاجر والأتمتة",
      en: "Web & MarTech",
    },
    tagline: {
      ar: "مواقع فائقة السرعة ومتاجر متكاملة مع Paymob وBosta وروبوتات CRM",
      en: "High-converting sites & stores integrated with Paymob, Bosta, and AI CRM workflows",
    },
    summary: {
      ar: "الإعلان القوي يفشل إذا وصل العميل لموقع بطيء أو صفحة شراء معقدة. نصمم ونبرمج مواقع احترافية، صفحات هبوط عالية التحويل، ومتاجر إلكترونية متصلة ببوابات الدفع والشحن المصرية وأنظمة الـ CRM والـ AI.",
      en: "Great ads fail on slow sites. We engineer blazing-fast websites, conversion-focused landing pages, and localized Egyptian e-commerce stores wired into Paymob, Bosta, CRM pipelines, and AI WhatsApp bots.",
    },
    egyptInsight: {
      ar: "ربط المتجر بسلاسة مع الدفع الإلكتروني (Paymob / InstaPay / ValU) والدفع عند الاستلام مع شركات الشحن (Bosta / Aramex) وتأكيد الطلب عبر واتساب يرفع معدل إتمام الطلبات بنسبة تفوق 35%.",
      en: "Seamless checkout with Paymob/Fawry/ValU + Cash-on-Delivery, Bosta shipping automation, and WhatsApp order confirmation boosts completion rates by 35%+.",
    },
    baseMonthlyEgp: 28000,
    timeline: {
      ar: "٢ – ٦ أسابيع حسب حجم الموقع أو المتجر",
      en: "2–6 weeks depending on scope",
    },
    kpis: [
      { ar: "معدل التحويل على صفحة الهبوط (Landing CVR)", en: "Landing Page Conversion Rate" },
      { ar: "سرعة التحميل على موبايل 4G في مصر", en: "Sub-2s Mobile Load Speed" },
      { ar: "انخفاض نسبة السلات المتروكة والارتجاع", en: "Reduced Cart Abandonment & COD RTO" },
    ],
    tools: ["Next.js", "Shopify", "WooCommerce", "Paymob & Fawry", "Bosta API", "HubSpot / Zoho / Make"],
    subServices: [
      {
        title: { ar: "تطوير المواقع وصفحات الهبوط عالية التحويل", en: "Custom Websites & CRO Landing Pages" },
        description: {
          ar: "تصميم واجهات UI/UX مخصصة سريعة وآمنة، متوافقة تمامًا مع الموبايل واللغتين العربية والإنجليزية.",
          en: "Bespoke mobile-first UI/UX engineering in Next.js or headless stacks designed strictly around conversion psychology.",
        },
        deliverables: [
          { ar: "تصميم UI/UX مخصص متجاوب مع كل الشاشات", en: "Bespoke Responsive UI/UX Design" },
          { ar: "تهيئة كاملة للـ SEO وسرعة الأداء", en: "95+ Lighthouse Performance & SEO" },
        ],
      },
      {
        title: { ar: "بناء المتاجر الإلكترونية للسوق المصري", en: "Localized Egyptian E-Commerce Stores" },
        description: {
          ar: "إطلاق متاجر Shopify أو WooCommerce أو Custom متكاملة مع بوابات الدفع المحلية والتقسيط وشركات الشحن.",
          en: "Turnkey Shopify, WooCommerce, or custom stores wired to Paymob, Fawry, ValU/Sympl, and Bosta/Aramex.",
        },
        deliverables: [
          { ar: "ربط بوابات الدفع والشحن وتأكيد الـ COD", en: "Payment, Shipping & COD Verification Setup" },
          { ar: "استرداد السلات المتروكة تلقائيًا", en: "Automated Cart Recovery Flows" },
        ],
      },
      {
        title: { ar: "أتمتة التسويق وربط الـ CRM", en: "CRM Integration & Marketing Automation" },
        description: {
          ar: "ربط نماذج الموقع وإعلانات ميتا فورًا بنظام CRM (HubSpot / Zoho / Google Sheets) مع تنبيهات فورية لفريق المبيعات.",
          en: "Instant lead routing from ads & forms into HubSpot, Zoho, or custom CRMs with automated Slack/WhatsApp sales alerts.",
        },
        deliverables: [
          { ar: "تصميم مراحل البيع داخل الـ CRM", en: "Custom Sales Pipeline Architecture" },
          { ar: "أتمتة المتابعة عبر الإيميل وواتساب", en: "Multi-Step Follow-Up Workflows" },
        ],
      },
      {
        title: { ar: "شات بوت الذكاء الاصطناعي والواتساب", en: "AI Chatbots & WhatsApp Sales Assistants" },
        description: {
          ar: "مساعد ذكي مدرب على منتجاتك وأسعارك يرد على استفسارات العملاء ٢٤/٧ ويحجز المواعيد أو يؤكد الطلبات.",
          en: "Bilingual AI assistants trained on your catalog to answer FAQs, qualify buyers, and book appointments 24/7.",
        },
        deliverables: [
          { ar: "بوت ذكي يدعم العامية المصرية والإنجليزية", en: "Egyptian Arabic & English AI Bot" },
          { ar: "تحويل سلس لمندوب المبيعات عند الحاجة", en: "Smart Human Handoff Protocol" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل تفضلون Shopify أم WooCommerce أم البرمجة الخاصة؟",
          en: "Do you recommend Shopify, WooCommerce, or Custom Next.js?",
        },
        answer: {
          ar: "نختار الأنسب لنموذج عملك: Shopify ممتاز للبراندات السريعة والتوسع، WooCommerce مرن بتكلفة تشغيل أقل، والبرمجة الخاصة (Next.js) مثالية للمنصات الكبرى والسرعة القصوى.",
          en: "We match the stack to your goals: Shopify for rapid DTC scaling, WooCommerce for cost flexibility, and custom Next.js for enterprise speed and bespoke workflows.",
        },
      },
      {
        question: {
          ar: "هل تساعدون في تقليل مرتجعات الدفع عند الاستلام (COD)؟",
          en: "Can you help reduce Cash-on-Delivery (COD) return rates?",
        },
        answer: {
          ar: "نعم، نفعّل رسائل تأكيد تلقائية على واتساب قبل الشحن، وتكامل الدفع المسبق بحوافز ذكية، مما يخفض المرتجعات بشكل ملحوظ.",
          en: "Yes—via automated WhatsApp pre-dispatch verification and smart prepaid checkout incentives.",
        },
      },
      {
        question: {
          ar: "هل أمتلك الكود والحسابات بالكامل؟",
          en: "Do we own the full codebase and accounts?",
        },
        answer: {
          ar: "نعم بنسبة 100%، جميع النطاقات والاستضافة والحسابات والكود المصدري تكون باسم شركتك بالكامل.",
          en: "100% yes. Every domain, hosting account, repository, and store license belongs solely to your company.",
        },
      },
    ],
  },
  {
    id: "div-08",
    slug: "offline-pr-events",
    code: "08",
    icon: "Megaphone",
    accent: "indigo",
    name: {
      ar: "التسويق التقليدي والعلاقات العامة والفعاليات",
      en: "Offline Media (OOH), PR & Events",
    },
    shortName: {
      ar: "الأوفلاين والـ PR والفعاليات",
      en: "OOH, PR & Events",
    },
    tagline: {
      ar: "حضور طاغٍ على محاور القاهرة والساحل، وتغطية إعلامية، وفعاليات لا تُنسى",
      en: "Dominate Cairo & North Coast billboards, earn Tier-1 press, and stage unforgettable activations",
    },
    summary: {
      ar: "القوة الحقيقية في السوق المصري تظهر عند دمج الأونلاين مع الأوفلاين. ندير حملات إعلانات الطرق (OOH)، العلاقات العامة والصحافة، التغطية التلفزيونية والراديو، وتنظيم المعارض والفعاليات الترويجية (BTL).",
      en: "True market leadership in Egypt bridges digital and physical presence. We plan OOH billboard networks, press & PR coverage, TV/radio media buying, and high-impact BTL activations and exhibitions.",
    },
    egyptInsight: {
      ar: "الدمج بين لوحة إعلانية على الدائري أو المحور أو الساحل مع حملة Retargeting رقمية وQR Code ذكي يضاعف الثقة والبحث عن اسم براندك بنسبة تتجاوز 3 أضعاف.",
      en: "Pairing strategic Cairo/North Coast OOH boards with geo-fenced digital retargeting and QR tracking triples branded search volume and buyer trust.",
    },
    baseMonthlyEgp: 35000,
    timeline: {
      ar: "٢ – ٦ أسابيع للتخطيط والتنفيذ الميداني",
      en: "2–6 weeks for media booking and on-ground execution",
    },
    kpis: [
      { ar: "تغطية المواقع الحيوية والوصول اليومي", en: "Prime Location Daily Impressions" },
      { ar: "حجم التغطية الصحفية والإعلامية (Earned PR)", en: "Tier-1 Press & Media Pickups" },
      { ar: "عدد الزوار والعملاء المسجلين في الفعاليات", en: "Event Leads & QR Scans Captured" },
    ],
    tools: ["OOH Network Mapping", "QR Dynamic Attribution", "PR Wire Egypt", "3D Booth CAD", "Radio/TV Media Desk"],
    subServices: [
      {
        title: { ar: "إعلانات الطرق واللوحات الإعلانية (OOH)", en: "Outdoor & Billboard Planning (OOH)" },
        description: {
          ar: "اختيار وتصميم اللوحات الاستراتيجية على الدائري، محور 26 يوليو، طريق السويس، التجمع، الشيخ زايد، والساحل الشمالي.",
          en: "Data-backed billboard buying and creative direction across Ring Road, Mehwar, New Cairo, Zayed, and North Coast.",
        },
        deliverables: [
          { ar: "خريطة المواقع الأنسب لميزانيتك", en: "Strategic Location & Sightline Map" },
          { ar: "تصميمات ضخمة عالية الوضوح مع QR تتبع", en: "High-Contrast OOH Artwork + QR Tracking" },
        ],
      },
      {
        title: { ar: "العلاقات العامة والظهور الإعلامي (PR)", en: "Public Relations & Media Placements" },
        description: {
          ar: "صياغة وتوزيع البيانات الصحفية، تنسيق اللقاءات التلفزيونية والاقتصادية، وإدارة السمعة المؤسسية.",
          en: "Arabic & English press releases, executive TV/podcast interviews, crisis comms, and tier-1 Egyptian business press.",
        },
        deliverables: [
          { ar: "نشر في أبرز المواقع والصحف الاقتصادية", en: "Tier-1 Business & Lifestyle Press Coverage" },
          { ar: "تقرير قيمة الظهور الإعلامي (PR Value)", en: "Media Reach & PR Equivalency Report" },
        ],
      },
      {
        title: { ar: "تنظيم الفعاليات والمعارض (Events & BTL)", en: "Events, Exhibitions & BTL Activations" },
        description: {
          ar: "تنظيم حفلات الإطلاق، تصميم وتنفيذ أجنحة المعارض (Booths)، وحملات التواجد الميداني في المولات والجامعات.",
          en: "Launch events, Cityscape/Cairo ICT exhibition booths, and experiential mall/campus activations with lead capture.",
        },
        deliverables: [
          { ar: "تصميم وتنفيذ الـ Booth والإدارة الميدانية", en: "Turnkey 3D Booth & On-Site Crew" },
          { ar: "نظام تسجيل رقمي فوري للزوار", en: "Digital Lead Capture & Follow-Up Sync" },
        ],
      },
      {
        title: { ar: "إعلانات الراديو والتلفزيون (ATL)", en: "Radio & TV Media Buying" },
        description: {
          ar: "تخطيط وشراء مساحات إعلانية في أوقات الذروة المرورية في مصر على الراديو والشاشات المرتبطة بمواسم التسوق.",
          en: "Drive-time radio spots (Nogoum FM, Nile FM) and seasonal Ramadan/peak TV media buying with competitive agency rates.",
        },
        deliverables: [
          { ar: "إنتاج الإعلان الإذاعي أو التلفزيوني", en: "Broadcast-Ready Audio/Video Spot" },
          { ar: "خطة البث والتوقيتات المثالية", en: "OptimizedGRP & Drive-Time Schedule" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          ar: "كيف تقيسون عائد إعلانات الطرق والفعاليات؟",
          en: "How do you measure ROI on OOH billboards and events?",
        },
        answer: {
          ar: "نربط كل حملة أوفلاين بروابط قصيرة وQR Codes مخصصة وارتفاع البحث المباشر عن اسم البراند (Branded Search) واستطلاع مصدر العميل داخل الـ CRM.",
          en: "We tie every offline asset to dynamic QR codes, trackable promo hooks, Branded Search lift, and CRM source attribution.",
        },
      },
      {
        question: {
          ar: "هل تنظمون المعارض الكبرى في مصر مثل Cityscape أو Cairo ICT؟",
          en: "Do you handle major Egyptian trade shows like Cityscape or Cairo ICT?",
        },
        answer: {
          ar: "نعم، نتولى التصميم ثلاثي الأبعاد للجناح، التنفيذ والطباعة، تدريب فريق الاستقبال، والحملات الرقمية التي تجذب الزوار لجناحك قبل وأثناء المعرض.",
          en: "Yes—covering 3D booth fabrication, staffing, pre-show digital lead invites, and post-event CRM follow-up.",
        },
      },
      {
        question: {
          ar: "هل يمكن دمج حملة الأوفلاين مع الديجيتال في خطة واحدة؟",
          en: "Can offline and digital run as one unified campaign?",
        },
        answer: {
          ar: "هذا هو جوهر عملنا في مدار 360°؛ توحيد الرسالة البصرية والجدول الزمني بين الشارع والسوشيال ميديا يضاعف تأثير كل جنيه.",
          en: "That is the core of Madar 360°—synchronizing street visibility with digital retargeting multiplies total campaign impact.",
        },
      },
    ],
  },
];

export function getDivisionBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((d) => d.slug === slug);
}

import type { TeamMember, TestimonialItem } from "./types";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: { ar: "م. عمر الفاروق", en: "Omar El-Farouk" },
    role: { ar: "الشريك المؤسس والمدير التنفيذي", en: "Co-Founder & Managing Director" },
    division: { ar: "الاستراتيجية وأبحاث السوق", en: "Strategy & Market Research" },
    bio: {
      ar: "١٢+ سنة خبرة في قيادة استراتيجيات النمو للشركات العقارية والتجارية في مصر والخليج.",
      en: "12+ years architecting omnichannel growth strategies for Egyptian & GCC enterprises.",
    },
    experience: "12+ Yrs",
    accent: "amber",
  },
  {
    name: { ar: "نوران عبد الرحمن", en: "Nouran Abdelrahman" },
    role: { ar: "مديرة التسويق بالأداء", en: "Head of Performance Media" },
    division: { ar: "الإعلانات الممولة والأداء", en: "Performance & Media Buying" },
    bio: {
      ar: "أدارت ميزانيات إعلانية تتجاوز ١٢٠ مليون جنيه عبر Meta وGoogle وTikTok بأعلى معايير ROAS.",
      en: "Managed 120M+ EGP in ad spend across Meta, Google & TikTok with strict ROAS accountability.",
    },
    experience: "9+ Yrs",
    accent: "emerald",
  },
  {
    name: { ar: "سلمى الهواري", en: "Salma El-Hawary" },
    role: { ar: "مديرة الإبداع والهوية البصرية", en: "Creative & Branding Director" },
    division: { ar: "البراندنج والإنتاج والعلاقات العامة", en: "Branding, Studio & PR" },
    bio: {
      ar: "متخصصة في بناء الهويات العربية/الإنجليزية المعاصرة والإخراج الفني للحملات المتكاملة.",
      en: "Specialist in bilingual visual identity systems and high-impact 360° campaign direction.",
    },
    experience: "10+ Yrs",
    accent: "rose",
  },
  {
    name: { ar: "كريم الشافعي", en: "Karim El-Shafei" },
    role: { ar: "رئيس قطاع الويب والأتمتة", en: "Head of Web, E-Commerce & MarTech" },
    division: { ar: "تطوير الويب والمتاجر والأتمتة", en: "Web, E-Commerce & AI Automation" },
    bio: {
      ar: "مهندس برمجيات وحلول تجارة إلكترونية متخصص في ربط المواقع ببوابات الدفع المصرية والـ CRM.",
      en: "Full-stack commerce & automation architect specializing in Paymob, Bosta, and AI CRM pipelines.",
    },
    experience: "8+ Yrs",
    accent: "orange",
  },
  {
    name: { ar: "أحمد زكي", en: "Ahmed Zaki" },
    role: { ar: "رئيس قسم السيو والبحث الذكي", en: "Head of SEO, Local Maps & GEO" },
    division: { ar: "تحسين محركات البحث", en: "SEO & GEO Division" },
    bio: {
      ar: "قاد أكثر من ٦٠ موقعًا مصريًا وإقليميًا للصفحة الأولى في جوجل وخرائط الأعمال ومحركات الذكاء الاصطناعي.",
      en: "Scaled 60+ Egyptian and MENA brands to Page-1 Google, Local Pack, and AI search citations.",
    },
    experience: "8+ Yrs",
    accent: "cyan",
  },
  {
    name: { ar: "ياسمين المنياوي", en: "Yasmine El-Meniawy" },
    role: { ar: "مديرة السوشيال ميديا والمؤثرين", en: "Social Media & Creator Lead" },
    division: { ar: "المحتوى والمؤثرين", en: "Social, UGC & Influencers" },
    bio: {
      ar: "تبني مجتمعات تفاعلية نشطة وتدير شبكة تضم أكثر من ٣٥٠ صانع محتوى ومؤثر موثوق في مصر.",
      en: "Builds high-engagement Arabic/English communities and oversees a 350+ vetted Egyptian creator network.",
    },
    experience: "7+ Yrs",
    accent: "sky",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: {
      ar: "تعاملنا مع ٣ شركات قبل مدار 360° وكانوا بيركزوا على اللايكات بس. فريق مدار ربط الإعلانات بالـ CRM وبالفعل ضاعفنا حجوزات المعاينة في التجمع خلال شهرين.",
      en: "Before Madar 360°, agencies sold us likes. Their team wired ads straight into our CRM and doubled qualified New Cairo site visits within 60 days.",
    },
    author: { ar: "م. طارق المنشاوي", en: "Eng. Tarek El-Menshawy" },
    role: { ar: "نائب رئيس قطاع المبيعات", en: "VP of Sales" },
    company: { ar: "مجموعة العمران للتطوير العقاري", en: "Al-Omran Developments" },
    metric: "3.4x Site Visits",
  },
  {
    quote: {
      ar: "تجديد المتجر وربط تأكيد الطلبات على واتساب مع فيديوهات الـ UGC حلّوا أكبر مشكلتين عندنا: السلات المتروكة ومرتجعات الشحن.",
      en: "Their Shopify CRO overhaul, automated WhatsApp COD confirmation, and UGC Reels solved our two biggest leaks: cart drops and shipping returns.",
    },
    author: { ar: "يوسف علام", en: "Youssef Allam" },
    role: { ar: "المؤسس والمدير التنفيذي", en: "Founder & CEO" },
    company: { ar: "كايرو روتس للأزياء", en: "Cairo Roots Apparel" },
    metric: "5.8x ROAS",
  },
  {
    quote: {
      ar: "النهارده أكتر من ٤٠٪ من مرضى المركز بييجوا من خرائط جوجل والفيديوهات التوعوية من غير ما ندفع جنيه زيادة في إعلانات يومية.",
      en: "Today over 40% of our new patients find us organically via Google Maps and our doctor Reels without paying extra daily ad spend.",
    },
    author: { ar: "د. هالة شكري", en: "Dr. Hala Shoukry" },
    role: { ar: "المدير الطبي", en: "Medical Director" },
    company: { ar: "مركز فيتا الطبي — الشيخ زايد", en: "Vita Medical Center — Zayed" },
    metric: "420+ Bookings/Mo",
  },
];

"use client";

import Link from "next/link";
import { Award, Building2, CheckCircle2, MapPin, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TEAM_MEMBERS } from "@/data/team";
import { SERVICE_DIVISIONS } from "@/data/services";
import { ACCENT_STYLES } from "@/components/DivisionIcon";
import { FadeIn } from "@/components/MotionPrimitives";

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      title: { ar: "العائد قبل المظاهر", en: "ROI Over Vanity" },
      desc: {
        ar: "لا نقيس نجاحنا بعدد المنشورات بل بتكلفة العميل المؤهل ونمو صافي المبيعات.",
        en: "We judge every deliverable by CPQL, ROAS, and net revenue impact—never empty impressions.",
      },
    },
    {
      icon: Users,
      title: { ar: "فريق متناغم في مكان واحد", en: "8 Disciplines, Zero Silos" },
      desc: {
        ar: "مصمم الجرافيك يجلس بجانب مشتري الإعلانات ومطور الموقع لضمان رسالة واحدة موحدة.",
        en: "Creatives, media buyers, SEO specialists, and engineers collaborate daily on one shared KPI board.",
      },
    },
    {
      icon: ShieldCheck,
      title: { ar: "شفافية 100% في البيانات والحسابات", en: "100% Account & Data Ownership" },
      desc: {
        ar: "كل حساباتك الإعلانية وموقعك وبيانات عملائك ملك لشركتك بالكامل، مع تقارير لحظية.",
        en: "You retain 100% ownership of ad accounts, pixels, domains, and live Looker Studio reporting.",
      },
    },
  ];

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story Hero */}
        <FadeIn className="max-w-4xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {t({ ar: "عن مدار 360°", en: "ABOUT MADAR 360° EGYPT" })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {t({
              ar: "تأسسنا لننهي فجوة الوكالات التقليدية في السوق المصري",
              en: "Founded to End Disconnected Marketing in Egypt",
            })}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {t({
              ar: "لاحظنا مع مئات الشركات في مصر مشكلة متكررة: شركة تصمم السوشيال، ومستقل يدير الإعلانات، وشركة برمجة تبني الموقع بلا فهم للتحويل—والنتيجة ميزانية ضائعة. في مدار 360° جمعنا كل فروع التسويق الحديثة والتقليدية تحت قيادة استراتيجية واحدة.",
              en: "Egyptian businesses often suffer from fragmented execution—one vendor for social, a freelancer for ads, and a dev shop unaware of conversion psychology. Madar 360° unifies all 8 divisions under one strategic roof.",
            })}
          </p>
        </FadeIn>

        {/* Core Principles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <FadeIn key={i} delay={i * 0.05} className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">{t(v.title)}</h2>
                <p className="text-sm leading-relaxed text-slate-400">{t(v.desc)}</p>
              </FadeIn>
            );
          })}
        </div>

        {/* 8-Branch Structure */}
        <div className="rounded-3xl border border-white/10 bg-[#0A0E18] p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                {t({ ar: "الهيكل التنظيمي: ٨ فروع متكاملة", en: "Organizational Architecture: 8 Integrated Divisions" })}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {t({ ar: "كل مشروع يُدار عبر Account Director ينسق العمل بين الفروع المطلوبة.", en: "Every account is orchestrated by a dedicated Director across required divisions." })}
              </p>
            </div>
            <Link
              href="/services"
              className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950"
            >
              {t({ ar: "تفاصيل كل فرع", en: "Explore Divisions" })}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SERVICE_DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                href={`/services/${d.slug}`}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0F1420] p-3.5 text-sm text-slate-200 hover:border-amber-500/40 transition"
              >
                <span className="font-kpi text-xs font-bold text-amber-400">{d.code}</span>
                <span className="font-medium">{t(d.shortName)}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <div className="mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {t({ ar: "قيادة الفروع", en: "LEADERSHIP & HEADS OF DIVISION" })}
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              {t({ ar: "خبراء مصريون يقودون نموك", en: "Specialists Leading Every Discipline" })}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => {
              const style = ACCENT_STYLES[member.accent];
              return (
                <FadeIn
                  key={idx}
                  delay={idx * 0.04}
                  className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border font-bold text-lg ${style.badge}`}>
                      {member.name.en.charAt(0)}
                    </div>
                    <span className="font-kpi rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                      {member.experience}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{t(member.name)}</h3>
                    <div className="text-xs font-semibold text-amber-400 mt-0.5">{t(member.role)}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{t(member.division)}</div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{t(member.bio)}</p>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* Offices */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Building2 className="h-5 w-5" />
              <span>{t({ ar: "المقر الرئيسي — القاهرة الجديدة", en: "Headquarters — New Cairo" })}</span>
            </div>
            <p className="text-sm text-slate-300 flex items-start gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
              <span>
                {t({
                  ar: "شارع التسعين الشمالي، مبنى بيزنس بارك، الدور الرابع، التجمع الخامس، القاهرة.",
                  en: "North 90th Street, Business Park Tower, 4th Floor, Fifth Settlement, Cairo.",
                })}
              </span>
            </p>
            <div className="text-xs text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>{t({ ar: "يضم استوديو التصوير الداخلي وفرق الأداء والتقنية", en: "Houses In-House Studio, Performance & Tech Pods" })}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Building2 className="h-5 w-5" />
              <span>{t({ ar: "فرع الإسكندرية والدلتا — سموحة", en: "Alexandria & Delta Office — Smouha" })}</span>
            </div>
            <p className="text-sm text-slate-300 flex items-start gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
              <span>
                {t({
                  ar: "شارع فوزي معاذ، برج الأعمال، الدور السادس، سموحة، الإسكندرية.",
                  en: "Fawzy Moaz Street, Business Tower, 6th Floor, Smouha, Alexandria.",
                })}
              </span>
            </p>
            <div className="text-xs text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>{t({ ar: "يخدم عملاء الإسكندرية والساحل الشمالي والدلتا", en: "Serving Alexandria, North Coast & Delta Partners" })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

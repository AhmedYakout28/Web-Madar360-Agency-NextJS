"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calculator,
  CheckCircle2,
  Quote,
  Sparkles,
  Stethoscope,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_DIVISIONS } from "@/data/services";
import { EGYPT_INDUSTRIES } from "@/data/industries";
import { CASE_STUDIES } from "@/data/portfolio";
import { TESTIMONIALS } from "@/data/team";
import { ACCENT_STYLES, DivisionIcon } from "@/components/DivisionIcon";
import { FadeIn, ScaleCard } from "@/components/MotionPrimitives";
import { VisualCover } from "@/components/VisualCover";

export default function HomePage() {
  const { t, isRtl } = useLanguage();
  const [activeIndustrySlug, setActiveIndustrySlug] = useState(EGYPT_INDUSTRIES[0].slug);
  const activeIndustry =
    EGYPT_INDUSTRIES.find((i) => i.slug === activeIndustrySlug) ?? EGYPT_INDUSTRIES[0];

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const kpis = [
    {
      value: "+140",
      label: { ar: "علامة تجارية في مصر والخليج", en: "Brands Scaled Across Egypt & MENA" },
    },
    {
      value: "380M+ EGP",
      label: { ar: "مبيعات محققة للعملاء", en: "Client Revenue Attributed" },
    },
    {
      value: "8",
      label: { ar: "فروع تسويقية متكاملة", en: "Integrated Agency Divisions" },
    },
    {
      value: "94%",
      label: { ar: "معدل استمرارية العملاء", en: "Annual Client Retention" },
    },
  ];

  const methodology = [
    {
      step: "01",
      title: { ar: "التشخيص وأبحاث السوق", en: "Diagnose & Market Intel" },
      desc: {
        ar: "نحلل منافسيك في مصر، هوامش الربح، وسلوك المشتري لاكتشاف أسرع فرص النمو.",
        en: "Audit Egyptian competitors, unit economics, and funnel leaks before spending 1 EGP.",
      },
    },
    {
      step: "02",
      title: { ar: "هندسة الخطة 360°", en: "Architect the 360° Plan" },
      desc: {
        ar: "نربط الفروع المناسبة (الإعلانات، الإنتاج، السيو، الـ CRM) في خطة واحدة متزامنة.",
        en: "Select and synchronize the exact divisions—creative, paid media, SEO, and tech.",
      },
    },
    {
      step: "03",
      title: { ar: "الإطلاق والربط التقني", en: "Launch & Wire Attribution" },
      desc: {
        ar: "إطلاق الحملات مع تتبع CAPI وGA4 وتدفق الليدز مباشرة إلى واتساب والـ CRM.",
        en: "Go live with clean CAPI/GA4 tracking and instant WhatsApp + CRM lead routing.",
      },
    },
    {
      step: "04",
      title: { ar: "التحسين اليومي والتوسع", en: "Optimize & Scale Profitably" },
      desc: {
        ar: "اختبارات إعلانية أسبوعية وتقارير واضحة للأرباح وتكلفة الاستحواذ الفعلية.",
        en: "Weekly creative sprints and executive dashboards focused strictly on net ROI.",
      },
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-obsidian-grid border-b border-white/10 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-300">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>
                  {t({
                    ar: "وكالة تسويق 360° مصممة خصيصًا للسوق المصري",
                    en: "Full-Service 360° Growth Agency Built for Egypt",
                  })}
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.18] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {t({
                  ar: "كل فروع التسويق تحت سقف واحد.. ",
                  en: "All 8 Marketing Divisions Under One Roof — ",
                })}
                <span className="gold-gradient-text">
                  {t({
                    ar: "لتحويل ميزانيتك لمبيعات حقيقية",
                    en: "Built for Measurable Egyptian Growth",
                  })}
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t({
                  ar: "في مدار 360° لا نبيع لايكات أو ريتش وهمي. نجمع الاستراتيجية، الهوية البصرية، الإعلانات الممولة، الإنتاج الفني، السيو، تطوير المتاجر والأتمتة، وإعلانات الطرق والفعاليات في منظومة نمو واحدة تفهم عقلية العميل المصري.",
                  en: "Zero vanity metrics. We unite Brand Strategy, Creative Identity, Performance Media, Studio Production, SEO/GEO, E-Commerce & MarTech, and OOH/PR into one synchronized revenue engine tailored for Egypt.",
                })}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition hover:brightness-110"
                >
                  <Calculator className="h-4 w-4" />
                  <span>{t({ ar: "صمّم باقتك واحسب الميزانية", en: "Build Your Package & Budget" })}</span>
                </Link>

                <Link
                  href="/audit"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:bg-white/10"
                >
                  <Stethoscope className="h-4 w-4 text-emerald-400" />
                  <span>{t({ ar: "افحص تسويقك مجانًا في ٦٠ ثانية", en: "Free 60-Sec Marketing Audit" })}</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {t({ ar: "ربط مباشر مع Paymob وBosta وCRM", en: "Paymob, Bosta & CRM Native" })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {t({ ar: "إعلانات Meta & TikTok & Google معتمدة", en: "Certified Meta, TikTok & Google Team" })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {t({ ar: "مكاتب في القاهرة الجديدة والإسكندرية", en: "New Cairo HQ & Alexandria Branch" })}
                </span>
              </div>
            </div>

            {/* Right Telemetry Mockup Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-white/15 bg-[#0D1322]/90 p-6 shadow-2xl">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {t({ ar: "مؤشر الأداء الفعلي — السوق المصري", en: "LIVE EGYPT GROWTH TELEMETRY" })}
                    </div>
                    <div className="mt-1 text-base font-bold text-white">
                      {t({ ar: "لوحة قياس العائد 360°", en: "360° Revenue Attribution" })}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    {t({ ar: "متصل بالـ CRM", en: "CRM Synced" })}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-slate-400">
                      {t({ ar: "متوسط العائد (ROAS)", en: "Blended ROAS" })}
                    </div>
                    <div className="font-kpi mt-1 text-3xl font-bold text-emerald-400">5.4x</div>
                    <div className="mt-1 text-[11px] text-emerald-300/80">+38% QoQ</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-slate-400">
                      {t({ ar: "انخفاض تكلفة العميل", en: "Avg. CPL Reduction" })}
                    </div>
                    <div className="font-kpi mt-1 text-3xl font-bold text-amber-400">-41%</div>
                    <div className="mt-1 text-[11px] text-amber-300/80">
                      {t({ ar: "بعد أتمتة القمع", en: "Post-Funnel CRO" })}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-300">
                    {t({ ar: "توزيع التحويلات الناجحة في مصر", en: "Egyptian Channel Conversion Mix" })}
                  </div>
                  {[
                    { name: "Meta + Click-to-WhatsApp", pct: 42, color: "bg-amber-400" },
                    { name: "TikTok UGC & Reels Studio", pct: 26, color: "bg-emerald-400" },
                    { name: "Google Search & Local Maps", pct: 20, color: "bg-cyan-400" },
                    { name: "SEO / GEO & OOH Retargeting", pct: 12, color: "bg-violet-400" },
                  ].map((bar) => (
                    <div key={bar.name} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{bar.name}</span>
                        <span className="font-kpi font-semibold text-white">{bar.pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs">
                  <span className="text-amber-200">
                    {t({
                      ar: "٨ فرق متخصصة تتشارك نفس الأهداف اليومية",
                      en: "8 specialized divisions sharing one revenue KPI",
                    })}
                  </span>
                  <BarChart3 className="h-4 w-4 shrink-0 text-amber-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI IMPACT STRIP */}
      <section className="border-b border-white/10 bg-[#0A0E17] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {kpis.map((kpi, idx) => (
              <FadeIn key={idx} delay={idx * 0.05} className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 text-center sm:text-start">
                <div className="font-kpi text-3xl sm:text-4xl font-bold gold-gradient-text">
                  {kpi.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-slate-300">{t(kpi.label)}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ALL 8 MARKETING DIVISIONS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {t({ ar: "كل فروع شركات التسويق", en: "FULL-SPECTRUM AGENCY ARCHITECTURE" })}
              </span>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                {t({
                  ar: "٨ فروع متخصصة تعمل بتناغم تام لنمو شركتك",
                  en: "8 Specialized Divisions Working in Sync",
                })}
              </h2>
              <p className="text-slate-400">
                {t({
                  ar: "بدل التشتت بين ٥ جهات مختلفة، كل ما تحتاجه من البحث والاستراتيجية حتى التصوير والبرمجة وإعلانات الشارع في مكان واحد.",
                  en: "Stop juggling disconnected freelancers. From market intelligence and branding to studio shoots, code, and OOH billboards.",
                })}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              <span>{t({ ar: "استكشف الخريطة الكاملة للخدمات", en: "Explore Full Services Map" })}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_DIVISIONS.map((div, idx) => {
              const style = ACCENT_STYLES[div.accent];
              return (
                <FadeIn key={div.slug} delay={idx * 0.04}>
                  <ScaleCard className="h-full">
                    <Link
                      href={`/services/${div.slug}`}
                      className={`group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F1420] p-6 transition ${style.border}`}
                    >
                      <div>
                        <div className="mb-5 flex items-center justify-between">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${style.badge}`}>
                            <DivisionIcon name={div.icon} className="h-6 w-6" />
                          </div>
                          <span className="font-kpi text-sm font-bold text-slate-500 group-hover:text-slate-300">
                            {div.code}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
                          {t(div.name)}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-400 line-clamp-3">
                          {t(div.tagline)}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs font-semibold text-slate-300 group-hover:text-amber-400">
                        <span>{t({ ar: "التفاصيل والمخرجات", en: "Explore Deliverables" })}</span>
                        <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </div>
                    </Link>
                  </ScaleCard>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EGYPT INDUSTRIES INTERACTIVE PLAYBOOK */}
      <section className="border-y border-white/10 bg-[#0A0E18] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10 max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              {t({ ar: "خبرة قطاعية في السوق المصري", en: "EGYPT SECTOR INTELLIGENCE" })}
            </span>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              {t({
                ar: "اختَر مجالك واكتشف خلطة القنوات الرابحة",
                en: "Select Your Industry to See the Winning Playbook",
              })}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Industry Tabs */}
            <div className="lg:col-span-4 space-y-2">
              {EGYPT_INDUSTRIES.map((ind) => {
                const active = ind.slug === activeIndustry.slug;
                return (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => setActiveIndustrySlug(ind.slug)}
                    className={`w-full rounded-xl border px-4 py-3.5 text-start text-sm font-semibold transition cursor-pointer ${
                      active
                        ? "border-amber-500/50 bg-amber-500/15 text-white shadow-lg"
                        : "border-white/8 bg-white/[0.02] text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                  >
                    {t(ind.name)}
                  </button>
                );
              })}
            </div>

            {/* Active Industry Details */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-white/10 bg-[#0F1524] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{t(activeIndustry.name)}</h3>
                    <p className="mt-1.5 text-sm text-slate-300">{t(activeIndustry.tagline)}</p>
                  </div>
                  <Link
                    href="/industries"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-white/10"
                  >
                    <span>{t({ ar: "دليل القطاعات الكامل", en: "Full Sector Guide" })}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                    {t({ ar: "سلوك المشتري المصري في هذا القطاع", en: "Egyptian Buyer Psychology" })}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {t(activeIndustry.buyerBehavior)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <div className="text-xs font-bold text-emerald-400 mb-3">
                      {t({ ar: "القنوات الأعلى عائدًا", en: "Winning Channels" })}
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {activeIndustry.winningChannels.map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                          <span>{t(c)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-amber-400 mb-2">
                        {t({ ar: "الفروع المقترحة من مدار 360°", en: "Recommended Division Stack" })}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {activeIndustry.recommendedDivisions.map((slug) => {
                          const div = SERVICE_DIVISIONS.find((d) => d.slug === slug);
                          if (!div) return null;
                          return (
                            <Link
                              key={slug}
                              href={`/services/${slug}`}
                              className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:border-amber-400/50"
                            >
                              {t(div.shortName)}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-300">
                      <span className="font-bold text-white">{t({ ar: "نتيجة واقعية: ", en: "Benchmark ROI: " })}</span>
                      {t(activeIndustry.sampleRoi)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED CASE STUDIES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {t({ ar: "نتائج موثقة بالأرقام", en: "PROVEN EGYPT CASE STUDIES" })}
              </span>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                {t({ ar: "مشاريع حقيقية حققت قفزات في المبيعات", en: "Work That Moved Revenue Needles" })}
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              <span>{t({ ar: "كل دراسات الحالة", en: "View All Case Studies" })}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CASE_STUDIES.slice(0, 4).map((cs, idx) => (
              <FadeIn key={cs.slug} delay={idx * 0.05}>
                <ScaleCard className="h-full">
                  <Link
                    href={`/portfolio/${cs.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1420] transition hover:border-amber-500/40"
                  >
                    <VisualCover
                      accent={cs.accent}
                      tag={t(cs.industryName)}
                      metric={cs.headlineMetric}
                      label={t(cs.headlineLabel)}
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="text-xs text-slate-400 mb-2">
                          {t(cs.clientType)} • {t(cs.location)}
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition">
                          {t(cs.title)}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                          {t(cs.summary)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {cs.divisionSlugs.slice(0, 3).map((dSlug) => {
                            const div = SERVICE_DIVISIONS.find((d) => d.slug === dSlug);
                            return div ? (
                              <span
                                key={dSlug}
                                className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-300"
                              >
                                {t(div.shortName)}
                              </span>
                            ) : null;
                          })}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400">
                          {t({ ar: "اقرأ التفاصيل", en: "Read Case" })}
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScaleCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 4-STEP METHODOLOGY + INTERACTIVE TOOLS BANNER */}
      <section className="border-y border-white/10 bg-[#0A0E18] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <FadeIn className="mb-10 max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {t({ ar: "كيف نعمل معك؟", en: "THE MADAR 360° OPERATING SYSTEM" })}
              </span>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                {t({ ar: "من الفوضى التسويقية إلى نمو متوقع في ٤ مراحل", en: "From Fragmented Marketing to Predictable Scale" })}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {methodology.map((m, idx) => (
                <FadeIn
                  key={m.step}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-white/10 bg-[#0F1524] p-6"
                >
                  <div className="font-kpi text-3xl font-bold text-amber-400/90 mb-3">{m.step}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{t(m.title)}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{t(m.desc)}</p>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Interactive Tools Banner */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/15 via-[#111728] to-[#0D1220] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-slate-950">
                  <Calculator className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {t({ ar: "حاسبة الباقات والميزانية التفاعلية", en: "Interactive Package & Budget Builder" })}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t({
                    ar: "اختَر الفروع التي يحتاجها مشروعك من بين الـ ٨ فروع وحجم شركتك، واحصل فورًا على تقدير مبدئي واضح بالجنيه المصري.",
                    en: "Select the exact divisions your business needs, set your company stage, and get an instant EGP monthly estimate.",
                  })}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
                >
                  <span>{t({ ar: "ابدأ حساب باقتك الآن", en: "Launch Package Estimator" })}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-[#111728] to-[#0D1220] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-slate-950">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {t({ ar: "اختبار الصحة التسويقية في ٦٠ ثانية", en: "60-Second Marketing Health Check" })}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t({
                    ar: "أجب عن ٦ أسئلة سريعة واكتشف أين تتسرب ميزانيتك وما هي خطة الـ ٣٠ يومًا الأنسب لمشروعك في مصر.",
                    en: "Answer 6 quick diagnostic questions to uncover funnel leaks and get a prioritized 30-day growth plan.",
                  })}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/audit"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
                >
                  <span>{t({ ar: "ابدأ التشخيص المجاني", en: "Take Free Audit" })}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & FINAL CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {t({ ar: "شهادات شركائنا في مصر", en: "CLIENT FEEDBACK" })}
            </span>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              {t({ ar: "ماذا يقول أصحاب الأعمال عن مدار 360°؟", en: "Trusted by Ambitious Egyptian Founders" })}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-20">
            {TESTIMONIALS.map((item, idx) => (
              <FadeIn
                key={idx}
                delay={idx * 0.05}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0F1420] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <Quote className="h-6 w-6 text-amber-400/60" />
                    <span className="font-kpi rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">{t(item.quote)}</p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-bold text-white text-sm">{t(item.author)}</div>
                  <div className="text-xs text-slate-400">
                    {t(item.role)} — {t(item.company)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Final CTA */}
          <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#131B2E] via-[#171F34] to-[#1A1A28] p-8 sm:p-12 text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              {t({
                ar: "جاهز تبني منظومة تسويق 360° حقيقية لشركتك؟",
                en: "Ready to Build Your 360° Growth Engine in Egypt?",
              })}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-300">
              {t({
                ar: "احجز جلسة استراتيجية مجانية لمدة ٣٠ دقيقة مع فريقنا في القاهرة أو أونلاين لمراجعة وضعك الحالي وخطة التوسع.",
                en: "Book a free 30-minute strategy session with our Cairo & Alexandria directors to map your next quarter.",
              })}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 hover:brightness-110 transition"
              >
                <span>{t({ ar: "احجز جلستك الاستراتيجية الآن", en: "Book Your Free Strategy Call" })}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                <span>{t({ ar: "استعرض الـ ٨ فروع", en: "Browse All 8 Divisions" })}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

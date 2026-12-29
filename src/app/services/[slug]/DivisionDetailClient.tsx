"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ServiceDivision } from "@/data/types";
import { CASE_STUDIES } from "@/data/portfolio";
import { ACCENT_STYLES, DivisionIcon } from "@/components/DivisionIcon";
import { VisualCover } from "@/components/VisualCover";

export function DivisionDetailClient({ division }: { division: ServiceDivision }) {
  const { t, isRtl } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const style = ACCENT_STYLES[division.accent];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const relatedCases = CASE_STUDIES.filter((cs) =>
    cs.divisionSlugs.includes(division.slug)
  ).slice(0, 2);

  return (
    <div className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb + Hero */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/services" className="hover:text-amber-400">
              {t({ ar: "جميع الفروع", en: "All Divisions" })}
            </Link>
            <span>/</span>
            <span className="text-amber-400">{t(division.shortName)}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${style.badge}`}>
                  <DivisionIcon name={division.icon} className="h-8 w-8" />
                </div>
                <div>
                  <span className="font-kpi text-xs font-bold uppercase tracking-widest text-amber-400">
                    {t({ ar: `فرع ${division.code} — مدار 360°`, en: `DIVISION ${division.code} — MADAR 360°` })}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-1">
                    {t(division.name)}
                  </h1>
                </div>
              </div>

              <p className="text-lg text-amber-300/95 font-medium">{t(division.tagline)}</p>
              <p className="text-slate-300 leading-relaxed">{t(division.summary)}</p>

              {/* Egypt Market Insight */}
              <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                  <Sparkles className="h-4 w-4" />
                  <span>{t({ ar: "رؤية خاصة بالسوق المصري", en: "Egypt Market Advantage" })}</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{t(division.egyptInsight)}</p>
              </div>
            </div>

            {/* Sidebar Snapshot */}
            <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-[#0F1420] p-6 space-y-5">
              <div>
                <div className="text-xs text-slate-400">
                  {t({ ar: "الاستثمار الشهري التقديري", en: "Estimated Starting Retainer" })}
                </div>
                <div className="font-kpi text-3xl font-bold text-white mt-1">
                  {division.baseMonthlyEgp.toLocaleString()} <span className="text-sm text-amber-400">EGP / mo</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-white/10 pt-4 text-sm text-slate-300">
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-slate-400">{t({ ar: "المدة المتوقعة", en: "Typical Timeline" })}</div>
                  <div className="font-medium text-white">{t(division.timeline)}</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-xs font-bold text-slate-400 mb-2.5">
                  {t({ ar: "مؤشرات النجاح (KPIs)", en: "Core KPIs Tracked" })}
                </div>
                <ul className="space-y-2 text-xs text-slate-200">
                  {division.kpis.map((k, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{t(k)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href={`/contact?service=${division.slug}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-slate-950 hover:brightness-110 transition"
                >
                  <span>{t({ ar: "اطلب عرض سعر لهذا الفرع", en: "Request Division Proposal" })}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link
                  href={`/packages?service=${division.slug}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 transition"
                >
                  <span>{t({ ar: "احسبه مع فروع أخرى في الباقة", en: "Combine in Package Estimator" })}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Services & Deliverables */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
            {t({ ar: "الخدمات التفصيلية والمخرجات", en: "Detailed Capabilities & Deliverables" })}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {division.subServices.map((sub, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{t(sub.title)}</h3>
                  <span className="font-kpi text-xs text-amber-400">0{idx + 1}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{t(sub.description)}</p>
                <div className="border-t border-white/10 pt-3">
                  <div className="text-xs font-semibold text-emerald-400 mb-2">
                    {t({ ar: "ما تستلمه فعليًا:", en: "Deliverables:" })}
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {sub.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <span>{t(del)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Stack */}
        <div className="rounded-2xl border border-white/10 bg-[#0A0E18] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
            <Wrench className="h-4 w-4 text-amber-400" />
            <span>{t({ ar: "الأدوات والمنصات المعتمدة في هذا القسم", en: "Tools & Platforms We Deploy" })}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {division.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Related Case Studies */}
        {relatedCases.length > 0 && (
          <div>
            <h2 className="text-2xl font-extrabold text-white mb-6">
              {t({ ar: "نتائج هذا الفرع في السوق المصري", en: "Related Egypt Case Studies" })}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedCases.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/portfolio/${cs.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0F1420] hover:border-amber-500/40 transition"
                >
                  <VisualCover
                    accent={cs.accent}
                    tag={t(cs.industryName)}
                    metric={cs.headlineMetric}
                    label={t(cs.headlineLabel)}
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
                      {t(cs.title)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{t(cs.summary)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        <div className="max-w-3xl">
          <h2 className="text-2xl font-extrabold text-white mb-6">
            {t({ ar: "الأسئلة الشائعة", en: "Frequently Asked Questions" })}
          </h2>
          <div className="space-y-3">
            {division.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#0F1420] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-white cursor-pointer"
                  >
                    <span>{t(faq.question)}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-amber-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/8 px-5 py-4 text-sm leading-relaxed text-slate-300">
                      {t(faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

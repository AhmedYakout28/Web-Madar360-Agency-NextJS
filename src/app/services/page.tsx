"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_DIVISIONS } from "@/data/services";
import { ACCENT_STYLES, DivisionIcon } from "@/components/DivisionIcon";
import { FadeIn } from "@/components/MotionPrimitives";

export default function ServicesHubPage() {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="max-w-3xl space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-300">
            <Layers className="h-4 w-4" />
            <span>{t({ ar: "منظومة مدار 360° الكاملة", en: "MADAR 360° FULL-SERVICE MAP" })}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {t({
              ar: "جميع فروع شركات التسويق في مكان واحد متكامل",
              en: "Every Marketing Agency Discipline Under One Roof",
            })}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {t({
              ar: "تضم مدار 360° ثمانية فروع تخصصية مترابطة. يمكنك البدء بفرع واحد لحل عنق زجاجة محدد، أو دمج أكثر من فرع في خطة نمو موحدة للسوق المصري.",
              en: "Madar 360° operates 8 integrated specialist divisions. Start with one focused division or combine them into a unified growth pod.",
            })}
          </p>
        </FadeIn>

        {/* 8 Divisions Detailed Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICE_DIVISIONS.map((div, idx) => {
            const style = ACCENT_STYLES[div.accent];
            return (
              <FadeIn
                key={div.slug}
                delay={idx * 0.04}
                className={`rounded-3xl border border-white/10 bg-[#0F1420] p-6 sm:p-8 transition ${style.border}`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${style.badge}`}>
                      <DivisionIcon name={div.icon} className="h-7 w-7" />
                    </div>
                    <div>
                      <span className="font-kpi text-xs font-bold text-amber-400">
                        {t({ ar: `فرع ${div.code}`, en: `DIVISION ${div.code}` })}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">{t(div.name)}</h2>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300 mb-5">{t(div.summary)}</p>

                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 mb-5">
                  <div className="text-xs font-bold text-amber-400 mb-2">
                    {t({ ar: "الخدمات الفرعية الأساسية:", en: "Core Sub-Services:" })}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {div.subServices.map((sub, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                        <span>{t(sub.title)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="text-xs text-slate-400">
                    {t({ ar: "يبدأ من", en: "Starts from" })}{" "}
                    <span className="font-kpi font-bold text-white">
                      {div.baseMonthlyEgp.toLocaleString()} EGP
                    </span>
                    {t({ ar: " / شهريًا", en: " / mo" })}
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/packages?service=${div.slug}`}
                      className="text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      {t({ ar: "أضف للباقة", en: "Estimate" })}
                    </Link>
                    <Link
                      href={`/services/${div.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition"
                    >
                      <span>{t({ ar: "استكشف الفرع", en: "Explore Division" })}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </div>
  );
}

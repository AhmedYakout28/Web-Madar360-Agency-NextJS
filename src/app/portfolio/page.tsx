"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CASE_STUDIES } from "@/data/portfolio";
import { SERVICE_DIVISIONS } from "@/data/services";
import { EGYPT_INDUSTRIES } from "@/data/industries";
import { VisualCover } from "@/components/VisualCover";
import { FadeIn, ScaleCard } from "@/components/MotionPrimitives";

export default function PortfolioPage() {
  const { t, isRtl } = useLanguage();
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered = CASE_STUDIES.filter((cs) => {
    const matchInd = selectedIndustry === "all" || cs.industrySlug === selectedIndustry;
    const matchDiv =
      selectedDivision === "all" || cs.divisionSlugs.includes(selectedDivision);
    return matchInd && matchDiv;
  });

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl space-y-4 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {t({ ar: "سابقة الأعمال ودراسات الحالة", en: "RESULTS-DRIVEN PORTFOLIO" })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              ar: "مشاريع مصرية حقيقية.. بأرقام قبل وبعد",
              en: "Real Egyptian Campaigns — Before & After Metrics",
            })}
          </h1>
          <p className="text-slate-300">
            {t({
              ar: "تصفح كيف دمجت فروع مدار 360° بين الاستراتيجية والإنتاج والإعلانات والتقنية لتحقيق عائد قابل للقياس.",
              en: "Filter our case studies by industry or agency division to see how integrated execution compounds ROI.",
            })}
          </p>
        </FadeIn>

        {/* Filters */}
        <div className="mb-10 rounded-2xl border border-white/10 bg-[#0F1420] p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
            <Filter className="h-4 w-4" />
            <span>{t({ ar: "تصفية حسب القطاع أو الفرع:", en: "Filter by Industry or Division:" })}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedIndustry("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedIndustry === "all"
                  ? "bg-amber-500 text-slate-950"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {t({ ar: "كل القطاعات", en: "All Industries" })}
            </button>
            {EGYPT_INDUSTRIES.map((ind) => (
              <button
                key={ind.slug}
                type="button"
                onClick={() => setSelectedIndustry(ind.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedIndustry === ind.slug
                    ? "bg-amber-500 text-slate-950"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {t(ind.name)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-white/8 pt-3">
            <button
              type="button"
              onClick={() => setSelectedDivision("all")}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition cursor-pointer ${
                selectedDivision === "all"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              {t({ ar: "كل الفروع", en: "All 8 Divisions" })}
            </button>
            {SERVICE_DIVISIONS.map((div) => (
              <button
                key={div.slug}
                type="button"
                onClick={() => setSelectedDivision(div.slug)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  selectedDivision === div.slug
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-white/[0.03] text-slate-400 hover:text-white"
                }`}
              >
                {t(div.shortName)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-12 text-center space-y-3">
            <p className="text-slate-300">
              {t({
                ar: "لا توجد دراسة حالة منشورة لهذا التطابق المحدد حاليًا — يمكنك إعادة تعيين الفلاتر.",
                en: "No published case study matches this exact filter combination yet.",
              })}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDivision("all");
                setSelectedIndustry("all");
              }}
              className="rounded-full bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 cursor-pointer"
            >
              {t({ ar: "عرض كل الأعمال", en: "Reset Filters" })}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cs, idx) => (
              <FadeIn key={cs.slug} delay={idx * 0.04}>
                <ScaleCard className="h-full">
                  <Link
                    href={`/portfolio/${cs.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1420] hover:border-amber-500/40 transition"
                  >
                    <VisualCover
                      accent={cs.accent}
                      tag={t(cs.industryName)}
                      metric={cs.headlineMetric}
                      label={t(cs.headlineLabel)}
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="text-xs text-slate-400 mb-1.5">
                          {t(cs.clientType)} • {t(cs.location)}
                        </div>
                        <h2 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
                          {t(cs.title)}
                        </h2>
                        <p className="mt-2 text-sm text-slate-400 line-clamp-3">
                          {t(cs.summary)}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold text-amber-400">
                        <span>{t(cs.duration)}</span>
                        <span className="inline-flex items-center gap-1">
                          {t({ ar: "دراسة الحالة", en: "View Case" })}
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScaleCard>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/types";
import { SERVICE_DIVISIONS } from "@/data/services";

export function CaseStudyDetailClient({ study }: { study: CaseStudy }) {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/portfolio" className="hover:text-amber-400">
              {t({ ar: "سابقة الأعمال", en: "Portfolio" })}
            </Link>
            <span>/</span>
            <span className="text-amber-400">{t(study.industryName)}</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-bold text-emerald-300">
            <span className="font-kpi">{study.headlineMetric}</span>
            <span>•</span>
            <span>{t(study.headlineLabel)}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {t(study.title)}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span>{t(study.clientType)}</span>
            <span>•</span>
            <span>{t(study.location)}</span>
            <span>•</span>
            <span>{t(study.duration)}</span>
          </div>
        </div>

        {/* Before / After Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {study.metrics.map((m, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-[#0F1420] p-5 space-y-2">
              <div className="text-xs text-slate-400">{t(m.label)}</div>
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-kpi text-2xl font-bold text-white">{t(m.after)}</div>
                <span className="font-kpi rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {m.delta}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                {t({ ar: "قبل مدار:", en: "Before:" })} {t(m.before)}
              </div>
            </div>
          ))}
        </div>

        {/* Challenge & Strategy */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-3">
            <h2 className="text-lg font-bold text-rose-300">
              {t({ ar: "التحدي في السوق المصري", en: "The Challenge" })}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">{t(study.challenge)}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-3">
            <h2 className="text-lg font-bold text-emerald-300">
              {t({ ar: "استراتيجية مدار 360°", en: "The 360° Execution" })}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">{t(study.strategy)}</p>
          </div>
        </div>

        {/* Divisions Activated & Deliverables */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0A0E18] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {t({ ar: "فروع الشركة المشاركة في المشروع", en: "Divisions Activated" })}
            </h3>
            <div className="flex flex-wrap gap-2">
              {study.divisionSlugs.map((slug) => {
                const div = SERVICE_DIVISIONS.find((d) => d.slug === slug);
                if (!div) return null;
                return (
                  <Link
                    key={slug}
                    href={`/services/${slug}`}
                    className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:border-amber-500/40"
                  >
                    {div.code} — {t(div.shortName)}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A0E18] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {t({ ar: "أبرز المخرجات المنفذة", en: "Key Deliverables" })}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {study.deliverables.map((del, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{t(del)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quote if present */}
        {study.quote && (
          <div className="rounded-3xl border border-amber-500/25 bg-amber-500/10 p-7 space-y-4">
            <Quote className="h-7 w-7 text-amber-400" />
            <p className="text-lg font-medium text-white leading-relaxed">{t(study.quote.text)}</p>
            <div className="text-sm text-amber-200">
              <span className="font-bold">{t(study.quote.author)}</span> — {t(study.quote.role)}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#12192B] p-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              {t({ ar: "حابب تحقق نتائج مشابهة في مجالك؟", en: "Want Similar Results in Your Sector?" })}
            </h3>
            <p className="text-sm text-slate-300">
              {t({ ar: "احصل على خطة مخصصة أو احسب باقتك خلال دقيقة.", en: "Request a tailored plan or estimate your package in 60 seconds." })}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            <span>{t({ ar: "تواصل معنا الآن", en: "Talk to Our Team" })}</span>
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { EGYPT_INDUSTRIES } from "@/data/industries";
import { SERVICE_DIVISIONS } from "@/data/services";
import { ACCENT_STYLES } from "@/components/DivisionIcon";
import { FadeIn } from "@/components/MotionPrimitives";

export default function IndustriesPage() {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl space-y-4 mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            {t({ ar: "بوابة القطاعات المصرية", en: "EGYPT INDUSTRIES HUB" })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              ar: "استراتيجيات مصممة لطبيعة كل قطاع في مصر",
              en: "Tailored Growth Playbooks for Egypt's Core Sectors",
            })}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            {t({
              ar: "تسويق المطور العقاري يختلف جذريًا عن متجر الملابس أو العيادة أو المصنع. إليك خريطة القنوات والأخطاء الشائعة لكل قطاع.",
              en: "Real estate lead gen is radically different from fashion e-commerce, clinics, or industrial B2B. Explore our sector playbooks.",
            })}
          </p>
        </FadeIn>

        <div className="space-y-8">
          {EGYPT_INDUSTRIES.map((ind, idx) => {
            const style = ACCENT_STYLES[ind.accent];
            return (
              <FadeIn
                key={ind.slug}
                delay={idx * 0.04}
                className="rounded-3xl border border-white/10 bg-[#0F1420] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5 mb-6">
                  <div>
                    <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold mb-2 ${style.badge}`}>
                      0{idx + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">{t(ind.name)}</h2>
                    <p className="mt-1 text-sm text-slate-300">{t(ind.tagline)}</p>
                  </div>
                  <Link
                    href={`/contact?industry=${ind.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition"
                  >
                    <span>{t({ ar: "اطلب خطة لقطاعك", en: "Request Sector Plan" })}</span>
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      {t({ ar: "سلوك المشتري المصري", en: "Buyer Behavior in Egypt" })}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{t(ind.buyerBehavior)}</p>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-slate-200">
                      <span className="font-bold text-emerald-400">{t({ ar: "عائد مرجعي: ", en: "Benchmark: " })}</span>
                      {t(ind.sampleRoi)}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {t({ ar: "القنوات الرابحة", en: "Winning Channels" })}
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-200">
                      {ind.winningChannels.map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                          <span>{t(c)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                        {t({ ar: "أخطاء نحميك منها", en: "Common Pitfalls to Avoid" })}
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                        {ind.commonPitfalls.map((p, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                            <span>{t(p)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-slate-400 mb-2">
                        {t({ ar: "الفروع الموصى بها:", en: "Recommended Divisions:" })}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.recommendedDivisions.map((slug) => {
                          const div = SERVICE_DIVISIONS.find((d) => d.slug === slug);
                          return div ? (
                            <Link
                              key={slug}
                              href={`/services/${slug}`}
                              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:border-amber-400/40"
                            >
                              {t(div.shortName)}
                            </Link>
                          ) : null;
                        })}
                      </div>
                    </div>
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

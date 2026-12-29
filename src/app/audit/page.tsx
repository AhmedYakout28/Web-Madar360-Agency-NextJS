"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, RotateCcw, Send, Sparkles, Stethoscope } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AUDIT_QUESTIONS } from "@/data/packages";
import { SERVICE_DIVISIONS } from "@/data/services";

export default function AuditPage() {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === AUDIT_QUESTIONS.length;

  const totalScore = allAnswered
    ? Math.round(
        AUDIT_QUESTIONS.reduce((sum, q) => sum + q.options[answers[q.id]].score, 0) /
          AUDIT_QUESTIONS.length
      )
    : 0;

  const recommendedSlugs = Array.from(
    new Set(
      AUDIT_QUESTIONS.map((q) => {
        const idx = answers[q.id];
        return idx !== undefined ? q.options[idx].recommendationDivision : null;
      }).filter((x): x is string => Boolean(x))
    )
  ).slice(0, 4);

  const gradeBadge =
    totalScore >= 80
      ? { label: { ar: "جاهز للتوسع السريع (Scale Ready)", en: "Scale Ready" }, color: "text-emerald-400" }
      : totalScore >= 55
      ? { label: { ar: "يحتاج سد تسريبات التحويل", en: "Growth Leaks Detected" }, color: "text-amber-400" }
      : { label: { ar: "إعادة هيكلة عاجلة مطلوبة", en: "Urgent Rebuild Needed" }, color: "text-rose-400" };

  const handleSaveAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          company,
          source: "marketing_audit",
          auditScore: totalScore,
          services: recommendedSlugs,
          message: `نتيجة تشخيص الصحة التسويقية: ${totalScore}/100 — الفروع المقترحة: ${recommendedSlugs.join(", ")}`,
        }),
      });
      if (res.ok) setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-300">
            <Stethoscope className="h-4 w-4" />
            <span>{t({ ar: "تشخيص تسويقي مجاني في ٦٠ ثانية", en: "FREE 60-SECOND MARKETING AUDIT" })}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              ar: "اكتشف أين تتسرب ميزانيتك التسويقية في مصر",
              en: "Find Out Where Your Marketing Funnel Is Leaking Revenue",
            })}
          </h1>
          <p className="text-slate-300">
            {t({
              ar: "أجب عن ٦ أسئلة عملية لتحصل فورًا على تقييمك من ١٠٠ وأولويات الـ ٣٠ يومًا القادمة.",
              en: "Answer 6 practical questions to get your score out of 100 and prioritized 30-day action plan.",
            })}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400">
            <span>
              {t({
                ar: `تمت الإجابة على ${answeredCount} من ${AUDIT_QUESTIONS.length}`,
                en: `Answered ${answeredCount} of ${AUDIT_QUESTIONS.length}`,
              })}
            </span>
            <span className="font-kpi text-amber-400">
              {Math.round((answeredCount / AUDIT_QUESTIONS.length) * 100)}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${(answeredCount / AUDIT_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {!showResults ? (
          <div className="space-y-6">
            {AUDIT_QUESTIONS.map((q, qIdx) => (
              <div
                key={q.id}
                className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-400">{t(q.pillarName)}</span>
                  <span className="font-kpi text-slate-500">0{qIdx + 1}</span>
                </div>
                <h2 className="text-lg font-bold text-white">{t(q.question)}</h2>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = answers[q.id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`rounded-xl border p-3.5 text-start text-sm transition cursor-pointer ${
                          selected
                            ? "border-amber-500 bg-amber-500/15 text-white font-semibold"
                            : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                        }`}
                      >
                        {t(opt.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setShowResults(true)}
              className="w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-4 text-sm font-bold text-slate-950 shadow-xl disabled:opacity-40 cursor-pointer"
            >
              {allAnswered
                ? t({ ar: "اعرض نتيجتي وخطة الـ ٣٠ يومًا الآن", en: "Reveal My Score & 30-Day Plan" })
                : t({
                    ar: `أجب عن باقي الأسئلة (${AUDIT_QUESTIONS.length - answeredCount}) للمتابعة`,
                    en: `Answer ${AUDIT_QUESTIONS.length - answeredCount} more question(s) to continue`,
                  })}
            </button>
          </div>
        ) : (
          <div className="space-y-8 rounded-3xl border border-white/15 bg-[#0F1524] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t({ ar: "مؤشر الجاهزية التسويقية", en: "MARKETING HEALTH SCORE" })}
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-kpi text-5xl font-extrabold gold-gradient-text">
                    {totalScore}
                  </span>
                  <span className="font-kpi text-xl text-slate-400">/ 100</span>
                </div>
                <div className={`mt-2 text-sm font-bold ${gradeBadge.color}`}>
                  {t(gradeBadge.label)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowResults(false);
                  setSaved(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t({ ar: "إعادة الاختبار", en: "Retake Audit" })}</span>
              </button>
            </div>

            {/* Recommended Divisions */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>
                  {t({
                    ar: "الفروع ذات الأولوية لرفع نتائجك خلال ٣٠ يومًا:",
                    en: "Priority Divisions for Your Next 30 Days:",
                  })}
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recommendedSlugs.map((slug) => {
                  const div = SERVICE_DIVISIONS.find((d) => d.slug === slug);
                  if (!div) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/services/${slug}`}
                      className="rounded-2xl border border-white/10 bg-[#0A0E18] p-4 hover:border-amber-500/40 transition"
                    >
                      <div className="font-bold text-amber-300 text-sm">
                        {div.code} — {t(div.name)}
                      </div>
                      <p className="mt-1 text-xs text-slate-400 line-clamp-2">{t(div.tagline)}</p>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Save & Request Full Plan */}
            {saved ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center space-y-2">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                <div className="font-bold text-white">
                  {t({
                    ar: "تم تسجيل تشخيصك بنجاح! سيتواصل معك خبير النمو بالخطة الكاملة.",
                    en: "Audit Saved! A Madar 360° strategist will send your tailored action plan.",
                  })}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSaveAudit}
                className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 space-y-4"
              >
                <h4 className="text-base font-bold text-white">
                  {t({
                    ar: "احصل على جلسة مراجعة مجانية + ملف الخطة التنفيذية لنتيجتك",
                    en: "Get a Free 30-Min Review + Custom Action Plan for Your Score",
                  })}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ ar: "الاسم *", en: "Name *" })}
                    className="rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t({ ar: "الواتساب / الموبايل *", en: "WhatsApp / Phone *" })}
                    className="rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t({ ar: "اسم الشركة", en: "Company Name" })}
                    className="rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {saving
                      ? t({ ar: "جاري الحفظ...", en: "Saving..." })
                      : t({ ar: "احجز مراجعة الخطة مجانًا", en: "Send Audit & Book Free Review" })}
                  </span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

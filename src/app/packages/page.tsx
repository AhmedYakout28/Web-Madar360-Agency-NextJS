"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  CheckCircle2,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  AD_SPEND_OPTIONS,
  PACKAGE_TIERS,
  STAGE_MULTIPLIERS,
} from "@/data/packages";
import { SERVICE_DIVISIONS } from "@/data/services";
import { ACCENT_STYLES, DivisionIcon } from "@/components/DivisionIcon";

function PackagesContent() {
  const { t, lang } = useLanguage();
  const searchParams = useSearchParams();
  const [currency, setCurrency] = useState<"EGP" | "USD">("EGP");

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "performance-marketing",
    "social-media-content",
  ]);
  const [stageId, setStageId] = useState<string>("sme");
  const [adSpendId, setAdSpendId] = useState<string>("20k-60k");

  // Lead capture inside estimator
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const pre = searchParams.get("service");
    if (pre && SERVICE_DIVISIONS.some((d) => d.slug === pre)) {
      setSelectedSlugs((prev) => (prev.includes(pre) ? prev : [...prev, pre]));
    }
  }, [searchParams]);

  const toggleDivision = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const stageObj =
    STAGE_MULTIPLIERS.find((s) => s.id === stageId) ?? STAGE_MULTIPLIERS[1];

  const rawSum = selectedSlugs.reduce((acc, slug) => {
    const div = SERVICE_DIVISIONS.find((d) => d.slug === slug);
    return acc + (div ? div.baseMonthlyEgp : 0);
  }, 0);

  // Bundle discount: 10% for 3+ divisions, 18% for 5+ divisions
  const bundleDiscount =
    selectedSlugs.length >= 5 ? 0.18 : selectedSlugs.length >= 3 ? 0.1 : 0;

  const estimatedEgp = Math.round(rawSum * stageObj.multiplier * (1 - bundleDiscount) / 500) * 500;
  const estimatedUsd = Math.round(estimatedEgp / 50);

  const selectedNames = selectedSlugs
    .map((s) => SERVICE_DIVISIONS.find((d) => d.slug === s))
    .filter(Boolean)
    .map((d) => t(d!.shortName));

  const whatsappText =
    lang === "ar"
      ? `أهلًا مدار 360°، صممت باقة مخصصة على الموقع:\n- الفروع: ${selectedNames.join("، ") || "غير محدد"}\n- المرحلة: ${t(stageObj.label)}\n- الميزانية الإعلانية: ${adSpendId}\n- التقدير الشهري: ${estimatedEgp.toLocaleString()} ج.م`
      : `Hello Madar 360°, I built a custom package:\n- Divisions: ${selectedNames.join(", ") || "None"}\n- Stage: ${t(stageObj.label)}\n- Ad Spend: ${adSpendId}\n- Est. Retainer: ${estimatedEgp.toLocaleString()} EGP/mo`;

  const handleEstimatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !phone.trim()) {
      setErrorMsg(
        t({
          ar: "يرجى إدخال الاسم ورقم الموبايل/الواتساب.",
          en: "Please enter your name and mobile/WhatsApp number.",
        })
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          company,
          budget: adSpendId,
          source: "package_estimator",
          services: selectedSlugs,
          estimatedMonthlyEgp: estimatedEgp,
          message: `طلب باقة مخصصة (${t(stageObj.label)}) — الفروع: ${selectedNames.join(" + ")}`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmittedOk(true);
    } catch {
      setErrorMsg(
        t({
          ar: "حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى.",
          en: "Submission failed. Please try again.",
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header + Currency Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {t({ ar: "باقات شفافة للسوق المصري", en: "TRANSPARENT EGYPT PRICING" })}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
              {t({
                ar: "اختَر باقة جاهزة أو صمّم باقتك من الـ ٨ فروع",
                en: "Choose a Retainer Tier or Build Your Custom 360° Stack",
              })}
            </h1>
            <p className="text-slate-300">
              {t({
                ar: "أسعار واضحة بدون مصاريف خفية، مع مرونة كاملة في التوسع بين فروع الشركة.",
                en: "Clear monthly retainers in EGP or USD with zero hidden markups.",
              })}
            </p>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-[#0F1420] p-1 self-start">
            {(["EGP", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  currency === curr
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {curr === "EGP" ? t({ ar: "جنيه مصري (EGP)", en: "EGP" }) : "USD ($)"}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Standard Tiers */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 ${
                tier.popular
                  ? "border-amber-500/60 bg-gradient-to-b from-amber-500/12 via-[#111728] to-[#0D121F] shadow-2xl shadow-amber-500/10"
                  : "border-white/10 bg-[#0F1420]"
              }`}
            >
              <div>
                {tier.badge && (
                  <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t(tier.badge)}</span>
                  </div>
                )}
                <h2 className="text-2xl font-bold text-white">{t(tier.name)}</h2>
                <p className="mt-1.5 text-xs text-slate-400">{t(tier.subtitle)}</p>

                <div className="my-6 border-y border-white/10 py-5">
                  <div className="font-kpi text-4xl font-extrabold text-white">
                    {currency === "EGP"
                      ? `${tier.monthlyEgp.toLocaleString()} EGP`
                      : `$${tier.monthlyUsd.toLocaleString()}`}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    {t({ ar: "شهريًا (غير شامل ميزانية الإعلانات)", en: "per month (excl. ad spend)" })}
                  </div>
                </div>

                <p className="mb-4 text-xs font-semibold text-amber-300">{t(tier.idealFor)}</p>

                <ul className="space-y-3 text-sm text-slate-200">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                      <span>{t(f)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSlugs(tier.includedDivisions);
                    document.getElementById("estimator-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full rounded-full py-3 text-sm font-bold transition cursor-pointer ${
                    tier.popular
                      ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {t({ ar: "تخصيص هذه الباقة وطلبها", en: "Customize & Request Tier" })}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Custom Package Builder */}
        <section
          id="estimator-section"
          className="rounded-3xl border border-white/15 bg-[#0B101B] p-6 sm:p-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Calculator className="h-4 w-4" />
                <span>{t({ ar: "أداة تفصيل الباقة التفاعلية", en: "INTERACTIVE PACKAGE BUILDER" })}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {t({ ar: "صمّم باقتك حسب الفروع التي تحتاجها الآن", en: "Configure Your Custom Division Mix" })}
              </h2>
            </div>
            {bundleDiscount > 0 && (
              <div className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-300">
                {t({
                  ar: `تم تطبيق خصم باقة متكاملة ${Math.round(bundleDiscount * 100)}%`,
                  en: `${Math.round(bundleDiscount * 100)}% Multi-Division Bundle Discount Applied`,
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-white mb-3">
                  {t({ ar: "١. اختَر فروع التسويق المطلوبة:", en: "1. Select Needed Divisions:" })}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICE_DIVISIONS.map((div) => {
                    const active = selectedSlugs.includes(div.slug);
                    const style = ACCENT_STYLES[div.accent];
                    return (
                      <button
                        key={div.slug}
                        type="button"
                        onClick={() => toggleDivision(div.slug)}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-start transition cursor-pointer ${
                          active
                            ? "border-amber-500 bg-amber-500/15"
                            : "border-white/10 bg-[#0F1524] hover:border-white/25"
                        }`}
                      >
                        <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}>
                          <DivisionIcon name={div.icon} className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-white truncate">
                              {t(div.shortName)}
                            </span>
                            <span
                              className={`h-4 w-4 rounded-full border flex items-center justify-center text-[10px] ${
                                active
                                  ? "border-amber-400 bg-amber-400 text-slate-950 font-bold"
                                  : "border-slate-600"
                              }`}
                            >
                              {active ? "✓" : ""}
                            </span>
                          </div>
                          <div className="font-kpi text-xs text-slate-400 mt-1">
                            ~{div.baseMonthlyEgp.toLocaleString()} EGP
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-white mb-3">
                    {t({ ar: "٢. حجم ونشاط الشركة:", en: "2. Business Stage:" })}
                  </h3>
                  <div className="space-y-2">
                    {STAGE_MULTIPLIERS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStageId(st.id)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-start text-xs font-semibold transition cursor-pointer ${
                          stageId === st.id
                            ? "border-amber-500 bg-amber-500/15 text-white"
                            : "border-white/10 bg-[#0F1524] text-slate-300"
                        }`}
                      >
                        {t(st.label)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white mb-3">
                    {t({ ar: "٣. ميزانية الإعلانات الشهرية المتوقعة:", en: "3. Monthly Ad Spend Tier:" })}
                  </h3>
                  <div className="space-y-2">
                    {AD_SPEND_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAdSpendId(opt.id)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-start text-xs font-semibold transition cursor-pointer ${
                          adSpendId === opt.id
                            ? "border-emerald-500 bg-emerald-500/15 text-white"
                            : "border-white/10 bg-[#0F1524] text-slate-300"
                        }`}
                      >
                        {t(opt.label)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Estimate + Submission */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-amber-500/30 bg-[#0F1524] p-6 space-y-5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t({ ar: "الاستثمار الشهري التقديري", en: "Estimated Monthly Investment" })}
                  </div>
                  <div className="font-kpi mt-1 text-4xl font-extrabold gold-gradient-text">
                    {currency === "EGP"
                      ? `${estimatedEgp.toLocaleString()} EGP`
                      : `$${estimatedUsd.toLocaleString()}`}
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {t({
                      ar: `${selectedSlugs.length} فروع مختارة • يشمل مدير حساب مخصص وتقارير أداء`,
                      en: `${selectedSlugs.length} divisions selected • includes Account Director & live reporting`,
                    })}
                  </p>
                </div>

                {submittedOk ? (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                    <div className="font-bold text-white">
                      {t({ ar: "تم استلام تفاصيل باقتك بنجاح!", en: "Custom Package Request Saved!" })}
                    </div>
                    <p className="text-xs text-slate-300">
                      {t({
                        ar: "سيتواصل معك مدير تطوير الأعمال خلال ساعات، أو يمكنك فتح المحادثة فورًا عبر واتساب.",
                        en: "Our growth director will reach out shortly, or jump straight to WhatsApp below.",
                      })}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEstimatorSubmit} className="space-y-3 border-t border-white/10 pt-4">
                    <div className="text-xs font-bold text-white">
                      {t({ ar: "احصل على العرض الرسمي لباقتك:", en: "Lock In Your Custom Proposal:" })}
                    </div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t({ ar: "الاسم بالكامل *", en: "Full Name *" })}
                      className="w-full rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t({ ar: "رقم الموبايل / الواتساب (مصر) *", en: "Phone / WhatsApp *" })}
                      className="w-full rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t({ ar: "اسم الشركة أو البراند", en: "Company / Brand Name" })}
                      className="w-full rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                    {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
                    <button
                      type="submit"
                      disabled={submitting || selectedSlugs.length === 0}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-bold text-slate-950 hover:brightness-110 disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {submitting
                          ? t({ ar: "جاري الحفظ...", en: "Sending..." })
                          : t({ ar: "أرسل الطلب واحفظ التقدير", en: "Submit Custom Quote" })}
                      </span>
                    </button>
                  </form>
                )}

                <a
                  href={`https://wa.me/201028403600?text=${encodeURIComponent(whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 py-3 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t({ ar: "أرسل تفاصيل الباقة عبر واتساب فورًا", en: "Send Breakdown to WhatsApp" })}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-400">Loading...</div>}>
      <PackagesContent />
    </Suspense>
  );
}

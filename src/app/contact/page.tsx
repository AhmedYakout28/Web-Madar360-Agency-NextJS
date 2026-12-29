"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_DIVISIONS } from "@/data/services";
import { EGYPT_INDUSTRIES } from "@/data/industries";
import { AD_SPEND_OPTIONS } from "@/data/packages";

function ContactContent() {
  const { t, lang } = useLanguage();
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState(EGYPT_INDUSTRIES[0].name.ar);
  const [budget, setBudget] = useState(AD_SPEND_OPTIONS[1].id);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "performance-marketing",
  ]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc && SERVICE_DIVISIONS.some((d) => d.slug === svc)) {
      setSelectedServices([svc]);
    }
    const ind = searchParams.get("industry");
    if (ind) {
      const found = EGYPT_INDUSTRIES.find((i) => i.slug === ind);
      if (found) setIndustry(found.name[lang]);
    }
  }, [searchParams, lang]);

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !phone.trim()) {
      setErrorMsg(
        t({
          ar: "يرجى كتابة الاسم ورقم الموبايل للتواصل.",
          en: "Please provide your name and phone number.",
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
          email,
          company,
          industry,
          budget,
          source: "contact",
          services: selectedServices,
          message,
        }),
      });
      if (!res.ok) throw new Error("Submit error");
      setSubmitted(true);
    } catch {
      setErrorMsg(
        t({
          ar: "تعذر إرسال الطلب حاليًا، يمكنك مراسلتنا مباشرة على واتساب.",
          en: "Could not submit form right now. Please reach us directly on WhatsApp.",
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {t({ ar: "ابدأ مشروعك مع مدار 360°", en: "START YOUR GROWTH JOURNEY" })}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              ar: "احجز جلسة استراتيجية مجانية في القاهرة أو أونلاين",
              en: "Book Your Free Strategy Consultation",
            })}
          </h1>
          <p className="text-slate-300">
            {t({
              ar: "شاركنا أهدافك وسيرد عليك مدير تطوير الأعمال خلال أقل من ساعتين بخطة مبدئية.",
              en: "Share your goals and our growth director will respond within 2 business hours.",
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-3xl border border-emerald-500/35 bg-emerald-500/10 p-10 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">
                  {t({ ar: "شكرًا لتواصلك مع مدار 360°!", en: "Thank You — Request Received!" })}
                </h2>
                <p className="text-sm text-slate-200 max-w-md mx-auto">
                  {t({
                    ar: "تم تسجيل بياناتك في نظامنا بنجاح. إذا كنت في عجلة، يمكنك بدء المحادثة فورًا عبر واتساب.",
                    en: "Your inquiry is logged in our CRM. Need immediate support? Jump into WhatsApp below.",
                  })}
                </p>
                <a
                  href={`https://wa.me/201028403600?text=${encodeURIComponent(
                    `أهلًا مدار 360°، أنا ${name} (${company || "مشروعي"}) وأرسلت طلب استشارة على الموقع.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t({ ar: "متابعة عبر واتساب الآن", en: "Continue on WhatsApp" })}</span>
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-[#0F1420] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "الاسم بالكامل *", en: "Full Name *" })}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "رقم الموبايل / الواتساب *", en: "Mobile / WhatsApp *" })}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+20 10..."
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "البريد الإلكتروني", en: "Work Email" })}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "اسم الشركة / البراند", en: "Company / Brand" })}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "القطاع / المجال", en: "Industry" })}
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {EGYPT_INDUSTRIES.map((i) => (
                        <option key={i.slug} value={t(i.name)}>
                          {t(i.name)}
                        </option>
                      ))}
                      <option value="أخرى / Other">{t({ ar: "قطاع آخر", en: "Other Sector" })}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {t({ ar: "الميزانية التسويقية الشهرية", en: "Monthly Budget Tier" })}
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {AD_SPEND_OPTIONS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {t(b.label)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    {t({ ar: "الفروع المطلوبة:", en: "Divisions Interested In:" })}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_DIVISIONS.map((div) => {
                      const active = selectedServices.includes(div.slug);
                      return (
                        <button
                          key={div.slug}
                          type="button"
                          onClick={() => toggleService(div.slug)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? "bg-amber-500 text-slate-950"
                              : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                          }`}
                        >
                          {t(div.shortName)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    {t({ ar: "نبذة عن أهدافك أو التحدي الحالي", en: "Tell Us About Your Goals" })}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t({
                      ar: "مثال: نحتاج زيادة طلبات المتجر أو إطلاق مشروع عقاري خلال الشهر القادم...",
                      en: "e.g., Looking to double e-commerce orders or launch a new project next month...",
                    })}
                    className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3.5 text-sm font-bold text-slate-950 hover:brightness-110 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? t({ ar: "جاري الإرسال...", en: "Submitting..." })
                      : t({ ar: "أرسل طلب الاستشارة المجانية", en: "Send Free Consultation Request" })}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels & Offices */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">
                {t({ ar: "تواصل فوري عبر واتساب الأعمال", en: "Direct WhatsApp Business Desk" })}
              </h2>
              <p className="text-xs leading-relaxed text-slate-200">
                {t({
                  ar: "متاحون من الأحد للخميس (١٠ ص – ٧ م بتوقيت القاهرة) للرد السريع وتحديد المواعيد.",
                  en: "Available Sun–Thu (10 AM – 7 PM Cairo Time) for instant consultation scheduling.",
                })}
              </p>
              <a
                href="https://wa.me/201028403600"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span dir="ltr">+20 10 2840 3600</span>
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0F1420] p-6 space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="font-kpi" dir="ltr">+20 10 2840 3600</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>hello@madar360.eg</span>
              </div>
              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-amber-400 mt-1" />
                  <div>
                    <div className="font-bold text-white text-xs">
                      {t({ ar: "القاهرة الجديدة — التجمع الخامس", en: "New Cairo HQ" })}
                    </div>
                    <p className="text-xs text-slate-400">
                      {t({
                        ar: "شارع التسعين الشمالي، مبنى بيزنس بارك، الدور ٤",
                        en: "North 90th St., Business Park Tower, 4th Floor",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                  <div>
                    <div className="font-bold text-white text-xs">
                      {t({ ar: "الإسكندرية — سموحة", en: "Alexandria Branch" })}
                    </div>
                    <p className="text-xs text-slate-400">
                      {t({
                        ar: "شارع فوزي معاذ، برج الأعمال، الدور ٦",
                        en: "Fawzy Moaz St., Business Tower, 6th Floor",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-400">Loading...</div>}>
      <ContactContent />
    </Suspense>
  );
}

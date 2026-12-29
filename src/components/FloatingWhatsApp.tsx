"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_NUMBER = "201028403600";

export function FloatingWhatsApp() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);

  const quickTopics = [
    {
      label: { ar: "استفسار عن باقات التسويق 360°", en: "Ask about 360° Retainer Packages" },
      msg: {
        ar: "أهلًا فريق مدار 360°، حابب أستفسر عن باقات التسويق المتكاملة لمشروعي في مصر.",
        en: "Hello Madar 360°, I'd like to inquire about your 360° marketing packages.",
      },
    },
    {
      label: { ar: "حملة إعلانات ممولة ومبيعات", en: "Performance Ads & Lead Generation" },
      msg: {
        ar: "أهلًا مدار 360°، محتاج إطلاق حملة إعلانات ممولة (Meta/TikTok/Google) لزيادة المبيعات.",
        en: "Hi Madar 360°, we need performance media buying to scale leads/sales.",
      },
    },
    {
      label: { ar: "تصوير وإنتاج فيديوهات / متجر", en: "Video Production or E-Commerce Store" },
      msg: {
        ar: "أهلًا مدار 360°، مهتم بخدمات الإنتاج الفني أو تطوير متجر إلكتروني.",
        en: "Hi Madar 360°, I'm interested in media production or web/e-commerce development.",
      },
    },
  ];

  const makeUrl = (text: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 rounded-2xl border border-white/15 bg-[#0D1320]/95 p-4 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="text-sm font-bold text-white">
                {t({ ar: "تحدث مع مستشار نمو الآن", en: "Chat with a Growth Advisor" })}
              </div>
              <div className="text-xs text-emerald-400">
                {t({ ar: "متوسط الرد أقل من ٥ دقائق", en: "Avg. reply under 5 mins" })}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2">
            {quickTopics.map((item, i) => (
              <a
                key={i}
                href={makeUrl(item.msg[lang])}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
              >
                <span>{t(item.label)}</span>
                <Send className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp Quick Chat"
        className="flex h-14 items-center gap-2.5 rounded-full bg-emerald-500 px-4 text-slate-950 font-bold shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400 cursor-pointer"
      >
        <MessageCircle className="h-6 w-6 fill-slate-950/15" />
        <span className="hidden sm:inline text-sm">
          {t({ ar: "واتساب مباشر", en: "WhatsApp" })}
        </span>
      </button>
    </div>
  );
}

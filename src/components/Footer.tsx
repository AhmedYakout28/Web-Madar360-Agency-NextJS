"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_DIVISIONS } from "@/data/services";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#05070C] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-bold">
                360°
              </div>
              <div>
                <div className="font-bold text-white text-lg">
                  {lang === "ar" ? "مدار 360°" : "MADAR 360°"}
                </div>
                <p className="text-xs text-slate-400">
                  {t({
                    ar: "وكالة تسويق متكاملة للسوق المصري",
                    en: "Egypt's Full-Service 360° Growth Agency",
                  })}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t({
                ar: "نجمع ٨ فروع تسويقية متخصصة تحت سقف واحد لتحويل ميزانيتك التسويقية إلى نمو قابل للقياس في المبيعات والعلامة التجارية.",
                en: "Eight specialized marketing divisions under one roof—turning budgets into measurable Egyptian market growth.",
              })}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {t({ ar: "متاحون لمشاريع جديدة في مصر والخليج", en: "Accepting New Projects in Egypt & MENA" })}
            </div>
          </div>

          {/* All 8 Divisions */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t({ ar: "فروع الشركة (٨ أقسام)", en: "Our 8 Divisions" })}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_DIVISIONS.map((div) => (
                <li key={div.slug}>
                  <Link
                    href={`/services/${div.slug}`}
                    className="flex items-center gap-2 text-slate-400 transition hover:text-amber-400"
                  >
                    <span className="font-kpi text-xs text-amber-500/80">{div.code}</span>
                    <span>{t(div.shortName)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t({ ar: "روابط وأدوات ذكية", en: "Platform & Tools" })}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/packages" className="hover:text-amber-400 transition">
                  {t({ ar: "حاسبة الباقات والميزانية", en: "Package & Budget Estimator" })}
                </Link>
              </li>
              <li>
                <Link href="/audit" className="hover:text-amber-400 transition">
                  {t({ ar: "اختبار الصحة التسويقية (مجاني)", en: "60-Sec Marketing Health Audit" })}
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-amber-400 transition">
                  {t({ ar: "دراسات الحالة والأعمال", en: "Results & Case Studies" })}
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-amber-400 transition">
                  {t({ ar: "حلول القطاعات المصرية", en: "Egypt Industry Playbooks" })}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition">
                  {t({ ar: "المدونة وأبحاث السوق", en: "Insights & Guides" })}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition">
                  {t({ ar: "عن مدار 360° والفريق", en: "About Agency & Team" })}
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t({ ar: "بوابة الإدارة والـ CRM", en: "Admin CRM Portal" })}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices & Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t({ ar: "مكاتبنا في مصر", en: "Egypt Offices" })}
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400 mt-1" />
                <div>
                  <div className="font-semibold text-slate-200">
                    {t({ ar: "المقر الرئيسي — القاهرة الجديدة", en: "HQ — New Cairo" })}
                  </div>
                  <p className="text-xs">
                    {t({
                      ar: "شارع التسعين الشمالي، مبنى بيزنس بارك، التجمع الخامس",
                      en: "North 90th Street, Business Park Tower, Fifth Settlement",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                <div>
                  <div className="font-semibold text-slate-200">
                    {t({ ar: "فرع الإسكندرية — سموحة", en: "Alexandria Branch — Smouha" })}
                  </div>
                  <p className="text-xs">
                    {t({
                      ar: "شارع فوزي معاذ، برج الأعمال الدور ٦، سموحة",
                      en: "Fawzy Moaz St., Business Tower Fl. 6, Smouha",
                    })}
                  </p>
                </div>
              </div>
              <a
                href="tel:+201028403600"
                className="flex items-center gap-2.5 text-slate-300 hover:text-amber-400 transition pt-1"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="font-kpi" dir="ltr">
                  +20 10 2840 3600
                </span>
              </a>
              <a
                href="mailto:hello@madar360.eg"
                className="flex items-center gap-2.5 text-slate-300 hover:text-amber-400 transition"
              >
                <Mail className="h-4 w-4 text-amber-400" />
                <span>hello@madar360.eg</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {t({ ar: "مدار 360° للتسويق المتكامل — جميع الحقوق محفوظة", en: "MADAR 360° Marketing Agency Egypt. All rights reserved." })}
          </p>
          <p>
            {t({
              ar: "مصمم خصيصًا للسوق المصري — متوافق مع قانون حماية البيانات رقم 151 لسنة 2020",
              en: "Built for Egypt's Digital Ecosystem — Aligned with Egypt Data Law No. 151/2020",
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}

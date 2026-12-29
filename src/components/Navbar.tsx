"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Globe,
  Menu,
  Sparkles,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICE_DIVISIONS } from "@/data/services";
import { ACCENT_STYLES, DivisionIcon } from "./DivisionIcon";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: { ar: "الرئيسية", en: "Home" } },
    { href: "/portfolio", label: { ar: "أعمالنا", en: "Portfolio" } },
    { href: "/industries", label: { ar: "القطاعات", en: "Industries" } },
    { href: "/packages", label: { ar: "الباقات والحاسبة", en: "Packages" } },
    { href: "/audit", label: { ar: "فحص مجاني", en: "Free Audit" } },
    { href: "/blog", label: { ar: "المدونة", en: "Insights" } },
    { href: "/about", label: { ar: "عن مدار", en: "About" } },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07090F]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="3.5" fill="currentColor" />
              <path d="M12 2V5.5M22 12H18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-bold text-white text-base tracking-tight">
              <span>{lang === "ar" ? "مدار" : "MADAR"}</span>
              <span className="font-kpi text-amber-400">360°</span>
            </div>
            <p className="text-[11px] text-slate-400">
              {lang === "ar" ? "وكالة تسويق متكاملة — مصر" : "Full-Service Growth Agency"}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              pathname === "/" ? "text-amber-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            {t({ ar: "الرئيسية", en: "Home" })}
          </Link>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href="/services"
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname.startsWith("/services")
                  ? "text-amber-400 bg-white/5"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{t({ ar: "فروعنا (٨)", en: "8 Divisions" })}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
            </Link>

            {megaOpen && (
              <div className="absolute start-0 top-full pt-2 w-[720px]">
                <div className="rounded-2xl border border-white/10 bg-[#0D121E]/95 p-5 shadow-2xl backdrop-blur-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                        {t({ ar: "منظومة مدار 360°", en: "MADAR 360° ECOSYSTEM" })}
                      </p>
                      <p className="text-sm text-slate-300">
                        {t({
                          ar: "كل فروع شركات التسويق متكاملة تحت سقف واحد",
                          en: "Every specialized marketing discipline under one roof",
                        })}
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      {t({ ar: "عرض كل الفروع", en: "All Divisions" })}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {SERVICE_DIVISIONS.map((div) => {
                      const style = ACCENT_STYLES[div.accent];
                      return (
                        <Link
                          key={div.slug}
                          href={`/services/${div.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-white/10 hover:bg-white/5"
                        >
                          <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${style.badge}`}>
                            <DivisionIcon name={div.icon} className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white group-hover:text-amber-300 transition">
                              {t(div.shortName)}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-1">{t(div.tagline)}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active ? "text-amber-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-amber-400" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t({ ar: "احجز استشارة", en: "Book Strategy Call" })}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="xl:hidden rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0A0E18] px-4 py-4 space-y-2 max-h-[82vh] overflow-y-auto">
          <Link
            href="/services"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-amber-400"
          >
            {t({ ar: "جميع فروع الشركة (٨ فروع)", en: "All 8 Marketing Divisions" })}
          </Link>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 ps-2">
            {SERVICE_DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                href={`/services/${d.slug}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-white/5"
              >
                <span className="font-kpi text-amber-400">{d.code}</span>
                <span>{t(d.shortName)}</span>
              </Link>
            ))}
          </div>
          <div className="border-t border-white/10 pt-2 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {t(item.label)}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block rounded-xl bg-amber-500 px-4 py-3 text-center text-sm font-bold text-slate-950"
            >
              {t({ ar: "تواصل معنا / احجز استشارة مجانية", en: "Contact / Book Free Call" })}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

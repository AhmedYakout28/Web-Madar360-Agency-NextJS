"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { BlogPost } from "@/data/types";

export function BlogDetailClient({ post }: { post: BlogPost }) {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="py-14">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/blog" className="hover:text-amber-400">
              {t({ ar: "المدونة", en: "Insights" })}
            </Link>
            <span>/</span>
            <span className="text-amber-400">{t(post.category)}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            {t(post.title)}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 border-b border-white/10 pb-5">
            <span className="font-bold text-slate-200">{t(post.author)}</span>
            <span>({t(post.authorRole)})</span>
            <span>•</span>
            <span className="font-kpi">{post.publishedAt}</span>
            <span>•</span>
            <span>{t(post.readTime)}</span>
          </div>
        </div>

        <p className="text-lg leading-relaxed text-amber-200/90 font-medium">
          {t(post.excerpt)}
        </p>

        <div className="space-y-8">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white">{t(sec.heading)}</h2>
              <p className="text-base leading-relaxed text-slate-300">{t(sec.body)}</p>
            </section>
          ))}
        </div>

        {post.keyTakeaways.length > 0 && (
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              {t({ ar: "الخلاصة التنفيذية", en: "Key Takeaways" })}
            </h3>
            <ul className="space-y-2 text-sm text-slate-200">
              {post.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-1" />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-bold text-white">
              {t({ ar: "محتاج تطبيق هذه الاستراتيجية في شركتك؟", en: "Want Help Implementing This?" })}
            </div>
            <div className="text-xs text-slate-400">
              {t({ ar: "تواصل مع فريق مدار 360° لمناقشة خطة مخصصة.", en: "Talk with our Cairo & Alexandria directors." })}
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950"
          >
            <span>{t({ ar: "احجز استشارة", en: "Book Strategy Call" })}</span>
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}

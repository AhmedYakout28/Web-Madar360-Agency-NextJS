"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BLOG_POSTS } from "@/data/blog";
import type { BlogPost } from "@/data/types";
import { VisualCover } from "@/components/VisualCover";

export default function BlogPage() {
  const { t, isRtl } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.posts)) setPosts(data.posts);
      })
      .catch(() => {});
  }, []);

  const categories = [
    { key: "all", label: { ar: "كل المقالات", en: "All Insights" } },
    { key: "performance", label: { ar: "التسويق بالأداء", en: "Performance" } },
    { key: "seo", label: { ar: "السيو والبحث الذكي", en: "SEO & GEO" } },
    { key: "martech", label: { ar: "الأتمتة والمتاجر", en: "MarTech & E-Com" } },
    { key: "offline", label: { ar: "الإعلام 360°", en: "360° Media" } },
  ];

  const filtered = posts.filter((p) => {
    const matchesCat = category === "all" || p.categoryKey === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.ar.toLowerCase().includes(q) ||
      p.title.en.toLowerCase().includes(q) ||
      p.excerpt.ar.toLowerCase().includes(q) ||
      p.excerpt.en.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-300">
            <BookOpen className="h-4 w-4" />
            <span>{t({ ar: "مركز المعرفة والأبحاث", en: "MADAR 360° INSIGHTS" })}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            {t({
              ar: "مقالات وأبحاث عملية عن التسويق في السوق المصري",
              en: "Practical Marketing Playbooks for Egypt",
            })}
          </h1>
        </div>

        {/* Search + Categories */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  category === c.key
                    ? "bg-amber-500 text-slate-950"
                    : "border border-white/10 bg-[#0F1420] text-slate-300 hover:text-white"
                }`}
              >
                {t(c.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({ ar: "ابحث في المقالات...", en: "Search articles..." })}
              className="w-full rounded-full border border-white/15 bg-[#0F1420] ps-10 pe-4 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1420] hover:border-amber-500/40 transition"
            >
              <VisualCover
                accent={post.accent}
                tag={t(post.category)}
                label={t(post.readTime)}
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="font-kpi text-xs text-slate-400 mb-2">
                    {post.publishedAt} • {t(post.author)}
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-amber-300 transition leading-snug">
                    {t(post.title)}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-400 line-clamp-3">
                    {t(post.excerpt)}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold text-amber-400">
                  <span>{t(post.readTime)}</span>
                  <span className="inline-flex items-center gap-1">
                    {t({ ar: "اقرأ المقال", en: "Read Article" })}
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

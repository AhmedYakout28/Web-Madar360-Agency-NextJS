import { NextResponse } from "next/server";
import { BLOG_POSTS } from "@/data/blog";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createDynamicPost, listDynamicPosts } from "@/lib/db";
import type { AccentTheme, BlogPost } from "@/data/types";

export async function GET() {
  const dynamicPosts = listDynamicPosts();
  const posts = [...dynamicPosts, ...BLOG_POSTS];
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      titleAr?: string;
      titleEn?: string;
      excerptAr?: string;
      excerptEn?: string;
      categoryKey?: string;
      bodyAr?: string;
      bodyEn?: string;
      accent?: AccentTheme;
    };

    if (!body.titleAr || !body.bodyAr) {
      return NextResponse.json(
        { error: "Arabic title and body are required." },
        { status: 400 }
      );
    }

    const baseSlug = (body.titleEn || body.titleAr)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const slug = `${baseSlug || "article"}-${Date.now().toString().slice(-5)}`;

    const categoryMap: Record<string, { ar: string; en: string }> = {
      performance: { ar: "التسويق بالأداء", en: "Performance Media" },
      seo: { ar: "السيو والبحث الذكي", en: "SEO & GEO" },
      martech: { ar: "المبيعات والأتمتة", en: "Sales & Automation" },
      offline: { ar: "الإعلام المتكامل 360°", en: "360° Media" },
    };

    const catKey = body.categoryKey && categoryMap[body.categoryKey] ? body.categoryKey : "performance";

    const newPost: BlogPost = {
      slug,
      title: {
        ar: body.titleAr.trim(),
        en: (body.titleEn || body.titleAr).trim(),
      },
      excerpt: {
        ar: (body.excerptAr || body.bodyAr.slice(0, 140)).trim(),
        en: (body.excerptEn || body.excerptAr || body.bodyEn || body.bodyAr).slice(0, 140).trim(),
      },
      category: categoryMap[catKey],
      categoryKey: catKey,
      accent: body.accent || "amber",
      readTime: { ar: "٤ دقائق قراءة", en: "4 min read" },
      publishedAt: new Date().toISOString().slice(0, 10),
      author: { ar: "فريق تحرير مدار 360°", en: "Madar 360° Editorial" },
      authorRole: { ar: "فريق الأبحاث والنمو", en: "Growth & Research Desk" },
      sections: [
        {
          heading: { ar: "رؤية تنفيذية للسوق المصري", en: "Actionable Insight for Egypt" },
          body: {
            ar: body.bodyAr.trim(),
            en: (body.bodyEn || body.bodyAr).trim(),
          },
        },
      ],
      keyTakeaways: [
        {
          ar: "اربط الحملة بأهداف مبيعات واضحة وتتبع CAPI / CRM",
          en: "Align campaigns directly to revenue and CRM attribution",
        },
      ],
    };

    createDynamicPost(newPost);
    return NextResponse.json({ ok: true, post: newPost }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

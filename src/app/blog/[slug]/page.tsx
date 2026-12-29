import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BLOG_POSTS } from "@/data/blog";
import { listDynamicPosts } from "@/lib/db";
import { BlogDetailClient } from "./BlogDetailClient";

async function BlogArticleLoader({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const allPosts = [...listDynamicPosts(), ...BLOG_POSTS];
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }
  return <BlogDetailClient post={post} />;
}

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="py-24 text-center text-slate-400">Loading article...</div>}>
      <BlogArticleLoader params={params} />
    </Suspense>
  );
}

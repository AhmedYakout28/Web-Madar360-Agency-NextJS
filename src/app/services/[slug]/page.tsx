import { notFound } from "next/navigation";
import { getDivisionBySlug, SERVICE_DIVISIONS } from "@/data/services";
import { DivisionDetailClient } from "./DivisionDetailClient";

export function generateStaticParams() {
  return SERVICE_DIVISIONS.map((d) => ({ slug: d.slug }));
}

export default async function DivisionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    notFound();
  }
  return <DivisionDetailClient division={division} />;
}

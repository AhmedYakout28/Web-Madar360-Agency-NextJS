import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/data/portfolio";
import { CaseStudyDetailClient } from "./CaseStudyDetailClient";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) {
    notFound();
  }
  return <CaseStudyDetailClient study={study} />;
}

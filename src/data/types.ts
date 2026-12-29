export interface BilingualText {
  ar: string;
  en: string;
}

export type DivisionIconName =
  | "Compass"
  | "Palette"
  | "TrendingUp"
  | "MessageSquareShare"
  | "Clapperboard"
  | "SearchCheck"
  | "Code2"
  | "Megaphone";

export type AccentTheme =
  | "amber"
  | "emerald"
  | "sky"
  | "violet"
  | "rose"
  | "cyan"
  | "orange"
  | "indigo";

export interface SubServiceItem {
  title: BilingualText;
  description: BilingualText;
  deliverables: BilingualText[];
}

export interface FAQItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface ServiceDivision {
  id: string;
  slug: string;
  code: string;
  icon: DivisionIconName;
  accent: AccentTheme;
  name: BilingualText;
  shortName: BilingualText;
  tagline: BilingualText;
  summary: BilingualText;
  egyptInsight: BilingualText;
  baseMonthlyEgp: number;
  timeline: BilingualText;
  kpis: BilingualText[];
  tools: string[];
  subServices: SubServiceItem[];
  faqs: FAQItem[];
}

export interface CaseStudyMetric {
  label: BilingualText;
  before: BilingualText;
  after: BilingualText;
  delta: string;
}

export interface CaseStudy {
  slug: string;
  title: BilingualText;
  clientType: BilingualText;
  location: BilingualText;
  industrySlug: string;
  industryName: BilingualText;
  divisionSlugs: string[];
  accent: AccentTheme;
  headlineMetric: string;
  headlineLabel: BilingualText;
  summary: BilingualText;
  challenge: BilingualText;
  strategy: BilingualText;
  metrics: CaseStudyMetric[];
  deliverables: BilingualText[];
  duration: BilingualText;
  quote?: {
    text: BilingualText;
    author: BilingualText;
    role: BilingualText;
  };
}

export interface IndustryProfile {
  slug: string;
  name: BilingualText;
  tagline: BilingualText;
  accent: AccentTheme;
  buyerBehavior: BilingualText;
  winningChannels: BilingualText[];
  commonPitfalls: BilingualText[];
  recommendedDivisions: string[];
  sampleRoi: BilingualText;
}

export interface PackageTier {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  monthlyEgp: number;
  monthlyUsd: number;
  popular?: boolean;
  badge?: BilingualText;
  idealFor: BilingualText;
  features: BilingualText[];
  includedDivisions: string[];
}

export interface BlogPost {
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  category: BilingualText;
  categoryKey: string;
  accent: AccentTheme;
  readTime: BilingualText;
  publishedAt: string;
  author: BilingualText;
  authorRole: BilingualText;
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
  keyTakeaways: BilingualText[];
}

export interface TeamMember {
  name: BilingualText;
  role: BilingualText;
  division: BilingualText;
  bio: BilingualText;
  experience: string;
  accent: AccentTheme;
}

export interface TestimonialItem {
  quote: BilingualText;
  author: BilingualText;
  role: BilingualText;
  company: BilingualText;
  metric: string;
}

export type LeadStatus = "new" | "contacted" | "proposal_sent" | "won" | "archived";
export type LeadSource = "contact" | "package_estimator" | "marketing_audit";

export interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  industry: string;
  budget: string;
  source: LeadSource;
  status: LeadStatus;
  services: string[];
  message: string;
  auditScore?: number;
  estimatedMonthlyEgp?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditQuestion {
  id: string;
  pillar: "acquisition" | "brand" | "conversion" | "tracking";
  pillarName: BilingualText;
  question: BilingualText;
  options: {
    label: BilingualText;
    score: number;
    recommendationDivision: string;
  }[];
}

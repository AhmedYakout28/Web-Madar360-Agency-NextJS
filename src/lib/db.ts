import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { BlogPost, LeadRecord, LeadSource, LeadStatus } from "@/data/types";

interface DatabaseSchema {
  leads: LeadRecord[];
  dynamicPosts: BlogPost[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "madar360-db.json");

const SEED_LEADS: LeadRecord[] = [
  {
    id: "lead-seed-101",
    name: "م. حسام الدين سليمان",
    phone: "+20 100 451 8820",
    email: "hossam@landmark-eg.com",
    company: "لاند مارك العقارية — التجمع الخامس",
    industry: "العقارات والتطوير العقاري",
    budget: "150,000+ EGP/mo",
    source: "package_estimator",
    status: "proposal_sent",
    services: ["performance-marketing", "media-production", "web-ecommerce-martech", "offline-pr-events"],
    estimatedMonthlyEgp: 118000,
    message: "نجهز لإطلاق المرحلة الجديدة في التجمع الخامس ونحتاج حملة 360° تشمل التصوير، الإعلانات الممولة، وربط الـ CRM.",
    notes: "تم إرسال العرض الفني والمالي — ميعاد المتابعة الخميس 2 ظهرًا.",
    createdAt: "2026-12-02T11:20:00.000Z",
    updatedAt: "2026-12-03T14:10:00.000Z",
  },
  {
    id: "lead-seed-102",
    name: "سارة محمود طه",
    phone: "+20 111 908 3341",
    email: "sara@nilethread.eg",
    company: "Nile Thread Fashion",
    industry: "المتاجر الإلكترونية والأزياء",
    budget: "20,000 - 60,000 EGP/mo",
    source: "marketing_audit",
    status: "contacted",
    services: ["media-production", "performance-marketing", "web-ecommerce-martech"],
    auditScore: 52,
    message: "تم إكمال اختبار الصحة التسويقية (52/100) — الأولوية تقليل مرتجعات الـ COD وتوسيع إعلانات TikTok UGC.",
    notes: "تحتاج ربط Shopify مع Bosta وتأكيد واتساب.",
    createdAt: "2026-12-03T16:45:00.000Z",
    updatedAt: "2026-12-04T09:30:00.000Z",
  },
  {
    id: "lead-seed-103",
    name: "د. شريف عبد العزيز",
    phone: "+20 122 617 4409",
    email: "dr.sherif@zayedsmile.eg",
    company: "عيادات زايد سمايل للأسنان",
    industry: "العيادات والمراكز الطبية",
    budget: "20,000 - 60,000 EGP/mo",
    source: "contact",
    status: "new",
    services: ["seo-geo", "social-media-content", "media-production"],
    message: "مهتمين بباقة تصدر خرائط جوجل وتصوير فيديوهات قصيرة للأطباء في فرعي الشيخ زايد والمهندسين.",
    createdAt: "2026-12-04T19:15:00.000Z",
    updatedAt: "2026-12-04T19:15:00.000Z",
  },
  {
    id: "lead-seed-104",
    name: "خالد العقاد",
    phone: "+20 109 332 7105",
    email: "k.elakkad@deltapack-eg.com",
    company: "دلتا باك للصناعات — العاشر من رمضان",
    industry: "الشركات والمصانع B2B",
    budget: "60,000 - 150,000 EGP/mo",
    source: "contact",
    status: "won",
    services: ["strategy-research", "web-ecommerce-martech", "seo-geo"],
    estimatedMonthlyEgp: 65000,
    message: "تطوير موقع تصديري بالإنجليزية والعربية وحملة LinkedIn لفتح أسواق الخليج.",
    notes: "تم توقيع العقد وبدء مرحلة الاستراتيجية.",
    createdAt: "2026-11-26T10:00:00.000Z",
    updatedAt: "2026-12-01T15:00:00.000Z",
  },
];

function ensureDbExists(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial: DatabaseSchema = {
      leads: SEED_LEADS,
      dynamicPosts: [],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
  }
}

export function readDb(): DatabaseSchema {
  ensureDbExists();
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : SEED_LEADS,
      dynamicPosts: Array.isArray(parsed.dynamicPosts) ? parsed.dynamicPosts : [],
    };
  } catch {
    return { leads: SEED_LEADS, dynamicPosts: [] };
  }
}

function writeDb(data: DatabaseSchema): void {
  ensureDbExists();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmpPath, DB_PATH);
}

export function listLeads(): LeadRecord[] {
  const db = readDb();
  return [...db.leads].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function createLead(input: {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  industry?: string;
  budget?: string;
  source?: LeadSource;
  services?: string[];
  message?: string;
  auditScore?: number;
  estimatedMonthlyEgp?: number;
}): LeadRecord {
  const db = readDb();
  const now = new Date().toISOString();
  const record: LeadRecord = {
    id: `lead-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: (input.email || "").trim(),
    company: (input.company || "").trim(),
    industry: (input.industry || "عام / General").trim(),
    budget: (input.budget || "غير محدد").trim(),
    source: input.source || "contact",
    status: "new",
    services: Array.isArray(input.services) ? input.services : [],
    message: (input.message || "").trim(),
    auditScore: typeof input.auditScore === "number" ? input.auditScore : undefined,
    estimatedMonthlyEgp: typeof input.estimatedMonthlyEgp === "number" ? input.estimatedMonthlyEgp : undefined,
    createdAt: now,
    updatedAt: now,
  };
  db.leads.unshift(record);
  writeDb(db);
  return record;
}

export function updateLeadRecord(
  id: string,
  patch: { status?: LeadStatus; notes?: string }
): LeadRecord | null {
  const db = readDb();
  const idx = db.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;

  const existing = db.leads[idx];
  const updated: LeadRecord = {
    ...existing,
    status: patch.status ?? existing.status,
    notes: patch.notes !== undefined ? patch.notes : existing.notes,
    updatedAt: new Date().toISOString(),
  };
  db.leads[idx] = updated;
  writeDb(db);
  return updated;
}

export function deleteLeadRecord(id: string): boolean {
  const db = readDb();
  const next = db.leads.filter((l) => l.id !== id);
  if (next.length === db.leads.length) return false;
  db.leads = next;
  writeDb(db);
  return true;
}

export function listDynamicPosts(): BlogPost[] {
  return readDb().dynamicPosts;
}

export function createDynamicPost(post: BlogPost): BlogPost {
  const db = readDb();
  db.dynamicPosts.unshift(post);
  writeDb(db);
  return post;
}

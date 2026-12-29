"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  FilePlus2,
  Lock,
  LogOut,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { LeadRecord, LeadStatus } from "@/data/types";

const STATUS_BADGES: Record<LeadStatus, string> = {
  new: "bg-amber-500/20 text-amber-300 border-amber-500/35",
  contacted: "bg-sky-500/20 text-sky-300 border-sky-500/35",
  proposal_sent: "bg-violet-500/20 text-violet-300 border-violet-500/35",
  won: "bg-emerald-500/20 text-emerald-300 border-emerald-500/35",
  archived: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

export default function AdminDashboardPage() {
  const { t } = useLanguage();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const [email, setEmail] = useState("admin@madar360.eg");
  const [password, setPassword] = useState("madar2026");
  const [authError, setAuthError] = useState("");

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");

  // Publish blog state
  const [titleAr, setTitleAr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [categoryKey, setCategoryKey] = useState("performance");
  const [bodyAr, setBodyAr] = useState("");
  const [postMsg, setPostMsg] = useState("");

  const fetchLeads = async () => {
    const res = await fetch("/api/leads");
    if (res.ok) {
      const data = await res.json();
      setLeads(data.leads || []);
    }
  };

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => {
        if (r.ok) {
          setAuthenticated(true);
          return fetchLeads();
        }
      })
      .finally(() => setAuthChecked(true));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      await fetchLeads();
    } else {
      setAuthError(t({ ar: "بيانات الدخول غير صحيحة", en: "Invalid credentials" }));
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setLeads([]);
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      if (selectedLead?.id === id) setSelectedLead(data.lead);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    const res = await fetch(`/api/leads/${selectedLead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes: notesDraft }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? data.lead : l)));
      setSelectedLead(data.lead);
    }
  };

  const handleDeleteLead = async (id: string) => {
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPostMsg("");
    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titleAr, titleEn, categoryKey, bodyAr }),
    });
    if (res.ok) {
      setTitleAr("");
      setTitleEn("");
      setBodyAr("");
      setPostMsg(t({ ar: "تم نشر المقال بنجاح في المدونة!", en: "Article published to Blog!" }));
    }
  };

  if (!authChecked) {
    return <div className="py-24 text-center text-slate-400">Loading Admin CRM...</div>;
  }

  if (!authenticated) {
    return (
      <div className="py-20 px-4">
        <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-[#0F1420] p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                {t({ ar: "لوحة تحكم مدار 360° CRM", en: "Madar 360° Admin CRM" })}
              </h1>
              <p className="text-xs text-slate-400">
                {t({ ar: "إدارة العملاء المحتملين ونشر المقالات", en: "Manage leads & publish insights" })}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200 space-y-1">
            <div className="font-bold">{t({ ar: "بيانات الدخول التجريبية:", en: "Demo Credentials:" })}</div>
            <div dir="ltr" className="font-kpi">Email: admin@madar360.eg</div>
            <div dir="ltr" className="font-kpi">Pass: madar2026</div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
              />
            </div>
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              {t({ ar: "تسجيل الدخول للوحة الإدارة", en: "Sign In to CRM" })}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const wonLeads = leads.filter((l) => l.status === "won").length;
  const pipelineEgp = leads
    .filter((l) => l.estimatedMonthlyEgp && l.status !== "archived")
    .reduce((acc, l) => acc + (l.estimatedMonthlyEgp || 0), 0);

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-amber-400" />
            <div>
              <h1 className="text-2xl font-extrabold text-white">
                {t({ ar: "لوحة إدارة العملاء والـ CRM", en: "Madar 360° CRM & Publishing" })}
              </h1>
              <p className="text-xs text-slate-400">{email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t({ ar: "تسجيل الخروج", en: "Logout" })}</span>
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-5">
            <div className="text-xs text-slate-400">{t({ ar: "إجمالي الطلبات", en: "Total Leads" })}</div>
            <div className="font-kpi text-3xl font-bold text-white mt-1">{totalLeads}</div>
          </div>
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5">
            <div className="text-xs text-amber-300">{t({ ar: "طلبات جديدة", en: "New Inquiries" })}</div>
            <div className="font-kpi text-3xl font-bold text-amber-400 mt-1">{newLeads}</div>
          </div>
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-5">
            <div className="text-xs text-emerald-300">{t({ ar: "عملاء تم التعاقد معهم", en: "Won Accounts" })}</div>
            <div className="font-kpi text-3xl font-bold text-emerald-400 mt-1">{wonLeads}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0F1420] p-5">
            <div className="text-xs text-slate-400">{t({ ar: "قيمة الباقات الشهرية المقدرة", en: "Est. Monthly Pipeline" })}</div>
            <div className="font-kpi text-2xl sm:text-3xl font-bold text-white mt-1">
              {pipelineEgp.toLocaleString()} EGP
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="rounded-3xl border border-white/10 bg-[#0F1420] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="flex items-center gap-2 font-bold text-white">
              <Users className="h-4 w-4 text-amber-400" />
              <span>{t({ ar: "قائمة العملاء المحتملين (Leads)", en: "Incoming Leads Pipeline" })}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-white/[0.03] text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-3 text-start">{t({ ar: "العميل والشركة", en: "Client / Company" })}</th>
                  <th className="px-5 py-3 text-start">{t({ ar: "المصدر", en: "Source" })}</th>
                  <th className="px-5 py-3 text-start">{t({ ar: "الفروع المطلوبة", en: "Divisions" })}</th>
                  <th className="px-5 py-3 text-start">{t({ ar: "الحالة", en: "Status" })}</th>
                  <th className="px-5 py-3 text-start">{t({ ar: "إجراءات", en: "Actions" })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <div className="font-bold text-white">{lead.name}</div>
                      <div className="text-xs text-slate-400">
                        {lead.company || lead.industry} • <span dir="ltr">{lead.phone}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <span className="rounded-md bg-white/5 px-2.5 py-1 text-slate-300">
                        {lead.source}
                      </span>
                      {lead.auditScore !== undefined && (
                        <div className="font-kpi text-emerald-400 mt-1">Audit: {lead.auditScore}/100</div>
                      )}
                      {lead.estimatedMonthlyEgp !== undefined && (
                        <div className="font-kpi text-amber-400 mt-1">
                          ~{lead.estimatedMonthlyEgp.toLocaleString()} EGP
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {lead.services.slice(0, 3).map((s) => (
                          <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer ${
                          STATUS_BADGES[lead.status]
                        }`}
                      >
                        <option value="new" className="bg-[#0F1420] text-white">new</option>
                        <option value="contacted" className="bg-[#0F1420] text-white">contacted</option>
                        <option value="proposal_sent" className="bg-[#0F1420] text-white">proposal_sent</option>
                        <option value="won" className="bg-[#0F1420] text-white">won</option>
                        <option value="archived" className="bg-[#0F1420] text-white">archived</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLead(lead);
                            setNotesDraft(lead.notes || "");
                          }}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-amber-400 cursor-pointer"
                          title="Inspect Lead"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead.id)}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-rose-400 cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Publish New Blog Post */}
        <div className="rounded-3xl border border-white/10 bg-[#0F1420] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 font-bold text-white text-lg">
            <FilePlus2 className="h-5 w-5 text-emerald-400" />
            <span>{t({ ar: "نشر مقال جديد في المدونة فورًا", en: "Publish New Blog Article" })}</span>
          </div>

          <form onSubmit={handlePublishPost} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                required
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder={t({ ar: "عنوان المقال بالعربية *", en: "Arabic Title *" })}
                className="rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder={t({ ar: "العنوان بالإنجليزية", en: "English Title" })}
                className="rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
              />
              <select
                value={categoryKey}
                onChange={(e) => setCategoryKey(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
              >
                <option value="performance">Performance Media</option>
                <option value="seo">SEO & GEO</option>
                <option value="martech">Sales & Automation</option>
                <option value="offline">360° Media</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={bodyAr}
              onChange={(e) => setBodyAr(e.target.value)}
              placeholder={t({ ar: "نص المقال بالعربية...", en: "Article body..." })}
              className="w-full rounded-xl border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white"
            />
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="rounded-full bg-emerald-500 px-6 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 cursor-pointer"
              >
                {t({ ar: "نشر المقال الآن", en: "Publish Article" })}
              </button>
              {postMsg && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  {postMsg}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Lead Inspector Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0F1420] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">{selectedLead.name}</h3>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div><span className="text-slate-500">Company:</span> {selectedLead.company || "-"}</div>
              <div><span className="text-slate-500">Phone:</span> <span dir="ltr">{selectedLead.phone}</span></div>
              <div><span className="text-slate-500">Email:</span> {selectedLead.email || "-"}</div>
              <div><span className="text-slate-500">Industry:</span> {selectedLead.industry}</div>
              <div><span className="text-slate-500">Budget:</span> {selectedLead.budget}</div>
              <div><span className="text-slate-500">Services:</span> {selectedLead.services.join(", ") || "-"}</div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080B12] p-3 text-xs text-slate-200">
              {selectedLead.message || "No message"}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-amber-400">
                {t({ ar: "ملاحظات المتابعة الداخلية:", en: "Internal CRM Notes:" })}
              </label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#080B12] p-3 text-xs text-white"
              />
              <button
                type="button"
                onClick={handleSaveNotes}
                className="rounded-full bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 cursor-pointer"
              >
                {t({ ar: "حفظ الملاحظات", en: "Save Notes" })}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

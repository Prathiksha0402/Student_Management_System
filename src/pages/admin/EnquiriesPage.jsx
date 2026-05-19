import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Plus, Search, Phone, Mail, Calendar, ChevronRight, TrendingUp, UserCheck, UserX } from "lucide-react";
import { mockEnquiries } from "../../data/mockData";

const statusStyles = {
  New: { bg: "bg-brand-100 text-brand-700 border-brand-200" },
  "Follow-up": { bg: "bg-amber-100 text-amber-700 border-amber-200" },
  Interested: { bg: "bg-violet-100 text-violet-700 border-violet-200" },
  Converted: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  Lost: { bg: "bg-red-100 text-red-700 border-red-200" },
};

const sourceColors = {
  "Walk-in": "bg-sky-50 text-sky-700",
  Website: "bg-indigo-50 text-indigo-700",
  Referral: "bg-violet-50 text-violet-700",
  "Social Media": "bg-pink-50 text-pink-700",
};

export default function EnquiriesPage() {
  const [enquiries] = useState(mockEnquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const statuses = ["New", "Follow-up", "Interested", "Converted", "Lost"];
  const filtered = enquiries.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.course.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const conversionRate = Math.round((enquiries.filter((e) => e.status === "Converted").length / enquiries.length) * 100);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Enquiry & Lead Management</h1>
          <p className="text-slate-500">Track prospects from first contact to admission</p>
        </div>
        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30">
          <Plus className="h-4 w-4" /> Add Enquiry
        </button>
      </motion.div>

      {/* Pipeline Overview */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid gap-3 sm:grid-cols-5">
        {statuses.map((status) => {
          const count = enquiries.filter((e) => e.status === status).length;
          const style = statusStyles[status];
          return (
            <button key={status} onClick={() => setStatusFilter(statusFilter === status ? "All" : status)} className={`rounded-2xl border p-4 text-center transition hover:shadow-md ${statusFilter === status ? `${style.bg} shadow-sm` : "border-slate-200 bg-white"}`}>
              <p className="text-2xl font-bold text-slate-900">{count}</p>
              <p className={`mt-1 text-xs font-semibold ${statusFilter === status ? "" : "text-slate-500"}`}>{status}</p>
            </button>
          );
        })}
      </motion.div>

      {/* Conversion Rate Card */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex items-center gap-4 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5">
        <div className="rounded-2xl bg-emerald-100 p-3"><TrendingUp className="h-6 w-6 text-emerald-600" /></div>
        <div>
          <p className="font-semibold text-emerald-900">Conversion Rate: {conversionRate}%</p>
          <p className="text-sm text-emerald-700">{enquiries.filter((e) => e.status === "Converted").length} of {enquiries.length} leads converted to admissions</p>
        </div>
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search by name or course..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none" />
      </div>

      {/* Enquiry Cards */}
      <div className="space-y-3">
        {filtered.map((enquiry, i) => {
          const style = statusStyles[enquiry.status];
          return (
            <motion.div key={enquiry.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-brand-200 transition-all">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-indigo-100 text-sm font-bold text-brand-700">
                    {enquiry.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{enquiry.name}</p>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{enquiry.phone}</span>
                      <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{enquiry.email}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${sourceColors[enquiry.source] || "bg-slate-50 text-slate-600"}`}>{enquiry.source}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${style.bg}`}>{enquiry.status}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
                <span><strong className="text-slate-900">Course:</strong> {enquiry.course}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Enquired: {enquiry.date}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-brand-400" />Follow-up: {enquiry.followUpDate}</span>
              </div>
              {enquiry.notes && <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 italic">"{enquiry.notes}"</p>}
              <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {enquiry.status !== "Converted" && enquiry.status !== "Lost" && (
                  <button className="flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100">
                    <UserCheck className="h-3.5 w-3.5" /> Convert to Admission
                  </button>
                )}
                <button className="flex items-center gap-1 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100">
                  <ChevronRight className="h-3.5 w-3.5" /> Update Status
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Plus, X, ChevronDown, Search,
  CalendarDays, Clock, CheckCircle2, PlayCircle, BookOpen
} from "lucide-react";
import { mockBatches } from "../../data/mockData";

const statusStyles = {
  Active: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  Upcoming: { bg: "bg-brand-100 text-brand-700 border-brand-200", dot: "bg-brand-500" },
  Completed: { bg: "bg-slate-100 text-slate-600 border-slate-200", dot: "bg-slate-400" },
};

const statusIcons = {
  Active: PlayCircle,
  Upcoming: Clock,
  Completed: CheckCircle2,
};

function BatchModal({ onClose }) {
  const [form, setForm] = useState({ name: "", course: "", trainer: "", timing: "", startDate: "", endDate: "", status: "Upcoming" });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        <h2 className="font-display text-xl font-bold text-slate-900">Create New Batch</h2>
        <div className="mt-6 space-y-4">
          {[
            { label: "Batch Name", key: "name", placeholder: "e.g. MERN Morning Batch" },
            { label: "Course", key: "course", placeholder: "e.g. MERN Stack" },
            { label: "Trainer", key: "trainer", placeholder: "Trainer name" },
            { label: "Timing", key: "timing", placeholder: "e.g. 9:00 AM – 12:00 PM" },
            { label: "Start Date", key: "startDate", placeholder: "e.g. Jun 1, 2026" },
            { label: "End Date", key: "endDate", placeholder: "e.g. Dec 1, 2026" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
              <input
                type="text"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          ))}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Status</label>
            <div className="relative">
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full appearance-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none">
                <option>Active</option>
                <option>Upcoming</option>
                <option>Completed</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white">Create Batch</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function BatchesPage() {
  const [batches] = useState(mockBatches);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const filtered = batches.filter((b) => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.course.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <AnimatePresence>{showModal && <BatchModal onClose={() => setShowModal(false)} />}</AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Batch Management</h1>
          <p className="text-slate-500">Organize students into batches with assigned trainers</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 hover:from-brand-600 hover:to-brand-700">
          <Plus className="h-4 w-4" /> Create Batch
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-3 gap-4">
        {[
          { label: "Active Batches", value: batches.filter((b) => b.status === "Active").length, color: "text-emerald-600" },
          { label: "Upcoming", value: batches.filter((b) => b.status === "Upcoming").length, color: "text-brand-600" },
          { label: "Total Students", value: batches.reduce((s, b) => s + b.students, 0), color: "text-slate-900" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search batches..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none" />
        </div>
        <div className="flex gap-2">
          {["All", "Active", "Upcoming", "Completed"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${statusFilter === s ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}>{s}</button>
          ))}
        </div>
      </motion.div>

      {/* Batch Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((batch, i) => {
          const style = statusStyles[batch.status];
          const StatusIcon = statusIcons[batch.status];
          return (
            <motion.div key={batch.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand-200 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-brand-100">
                  <Users className="h-6 w-6 text-brand-600" />
                </div>
                <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.bg}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                  {batch.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900">{batch.name}</h3>
              <p className="mt-1 text-sm text-brand-600 font-medium">{batch.course}</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-slate-400" />{batch.timing}</div>
                <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-slate-400" />{batch.startDate} → {batch.endDate}</div>
                <div className="flex items-center gap-2"><Users className="h-4 w-4 text-slate-400" />{batch.students} students enrolled</div>
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">{batch.trainer.split(" ").map((n) => n[0]).join("")}</div>
                  {batch.trainer}
                </div>
              </div>
              <div className="mt-4 h-1.5 rounded-full bg-slate-100">
                <div className="h-1.5 rounded-full bg-gradient-to-r from-brand-400 to-indigo-500" style={{ width: batch.status === "Completed" ? "100%" : batch.status === "Active" ? "55%" : "0%" }} />
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 rounded-xl bg-brand-50 py-2 text-xs font-medium text-brand-700 hover:bg-brand-100">View Students</button>
                <button className="flex-1 rounded-xl bg-slate-50 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100">Edit Batch</button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

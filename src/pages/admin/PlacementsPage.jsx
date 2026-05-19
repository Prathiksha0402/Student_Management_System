import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Building, Briefcase, TrendingUp, Users, Search, Filter, ExternalLink } from "lucide-react";
import { mockPlacements } from "../../data/mockData";

const statusStyles = {
  Placed: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  Seeking: { bg: "bg-amber-100 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  "Not Applicable": { bg: "bg-slate-100 text-slate-500 border-slate-200", dot: "bg-slate-400" },
};

const typeStyles = {
  Job: "bg-violet-50 text-violet-700",
  Internship: "bg-sky-50 text-sky-700",
  "—": "bg-slate-50 text-slate-500",
};

export default function PlacementsPage() {
  const [placements] = useState(mockPlacements);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const placedCount = placements.filter((p) => p.status === "Placed").length;
  const seekingCount = placements.filter((p) => p.status === "Seeking").length;

  const filtered = placements.filter((p) => {
    const matchSearch = p.studentName.toLowerCase().includes(search.toLowerCase()) || (p.company !== "—" && p.company.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Placement Tracking</h1>
          <p className="text-slate-500">Monitor student career outcomes — jobs, internships & placements</p>
        </div>
        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30">
          <Award className="h-4 w-4" /> Add Placement
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-slate-900">{placements.length}</p>
          <p className="mt-1 text-xs text-slate-500">Total Tracked</p>
        </div>
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-emerald-700">{placedCount}</p>
          <p className="mt-1 text-xs text-emerald-600">Placed</p>
        </div>
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-amber-700">{seekingCount}</p>
          <p className="mt-1 text-xs text-amber-600">Seeking</p>
        </div>
        <div className="rounded-3xl border border-violet-200 bg-violet-50 p-5 shadow-sm text-center">
          <p className="text-3xl font-bold text-violet-700">{Math.round((placedCount / placements.length) * 100)}%</p>
          <p className="mt-1 text-xs text-violet-600">Placement Rate</p>
        </div>
      </motion.div>

      {/* Placement Rate Bar */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-base font-bold text-slate-900">Overall Placement Progress</h2>
          <span className="text-sm font-semibold text-violet-600">{placedCount}/{placements.length} students</span>
        </div>
        <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${(placedCount / placements.length) * 100}%` }} transition={{ duration: 1, delay: 0.3 }} className="h-full rounded-full bg-gradient-to-r from-violet-500 to-brand-500" />
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search student or company..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none" />
        </div>
        <div className="flex gap-2">
          {["All", "Placed", "Seeking"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${statusFilter === s ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Placements Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Student</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Course</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Company</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Package</th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Type</th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p, i) => {
                const style = statusStyles[p.status];
                return (
                  <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.04 * i }} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-brand-100 text-xs font-bold text-violet-700">
                          {p.studentName.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{p.studentName}</p>
                          <p className="text-xs text-slate-400">{p.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{p.course}</td>
                    <td className="px-6 py-4">
                      {p.company !== "—" ? (
                        <div className="flex items-center gap-1.5">
                          <Building className="h-3.5 w-3.5 text-slate-400" />
                          <span className="font-medium text-slate-900">{p.company}</span>
                        </div>
                      ) : <span className="text-slate-400">—</span>}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{p.role}</td>
                    <td className="px-6 py-4 font-semibold text-emerald-700">{p.salary}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${typeStyles[p.type]}`}>{p.type}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.bg}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {p.status}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Users, AlertTriangle, Search, ChevronDown } from "lucide-react";
import { mockStudents, mockBatches } from "../../data/mockData";

const attendanceColor = (pct) =>
  pct >= 85 ? "text-emerald-600" : pct >= 75 ? "text-amber-600" : "text-red-600";

const attendanceBg = (pct) =>
  pct >= 85 ? "bg-emerald-100" : pct >= 75 ? "bg-amber-100" : "bg-red-100";

export default function AdminAttendancePage() {
  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");

  const filtered = mockStudents.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    const matchBatch = batchFilter === "All" || s.batch === batchFilter;
    return matchSearch && matchBatch;
  });

  const avgAttendance = Math.round(mockStudents.reduce((s, st) => s + st.attendance, 0) / mockStudents.length);
  const belowThreshold = mockStudents.filter((s) => s.attendance < 75).length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Attendance Reports</h1>
        <p className="text-slate-500">Institute-wide attendance overview and student tracking</p>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm text-center">
          <p className="text-4xl font-bold text-brand-600">{avgAttendance}%</p>
          <p className="mt-1 text-sm text-slate-500">Institute Average</p>
          <div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-gradient-to-r from-brand-400 to-brand-600" style={{ width: `${avgAttendance}%` }} /></div>
        </div>
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm text-center">
          <p className="text-4xl font-bold text-emerald-700">{mockStudents.filter((s) => s.attendance >= 75).length}</p>
          <p className="mt-1 text-sm text-emerald-600">Students Above 75%</p>
        </div>
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm text-center">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="h-6 w-6 text-red-500" />
            <p className="text-4xl font-bold text-red-700">{belowThreshold}</p>
          </div>
          <p className="mt-1 text-sm text-red-600">Below 75% — Alerts Sent</p>
        </div>
      </motion.div>

      {/* Batch Summary */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-slate-900 mb-5">Attendance by Batch</h2>
        <div className="space-y-4">
          {mockBatches.filter((b) => b.status === "Active").map((batch, i) => {
            const batchStudents = mockStudents.filter((s) => s.batch === batch.name);
            if (batchStudents.length === 0) return null;
            const avg = batchStudents.length > 0 ? Math.round(batchStudents.reduce((s, st) => s + st.attendance, 0) / batchStudents.length) : 0;
            return (
              <div key={batch.id}>
                <div className="flex items-center justify-between mb-2 text-sm">
                  <div>
                    <span className="font-semibold text-slate-800">{batch.name}</span>
                    <span className="ml-2 text-slate-400 text-xs">{batchStudents.length} students</span>
                  </div>
                  <span className={`font-bold ${attendanceColor(avg)}`}>{avg}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${avg}%` }} transition={{ duration: 0.8, delay: 0.1 * i }} className={`h-full rounded-full ${avg >= 85 ? "bg-gradient-to-r from-emerald-400 to-teal-500" : avg >= 75 ? "bg-gradient-to-r from-amber-400 to-orange-500" : "bg-gradient-to-r from-red-400 to-red-600"}`} />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Student Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="mb-4 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search student..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none" />
          </div>
          <div className="relative">
            <select value={batchFilter} onChange={(e) => setBatchFilter(e.target.value)} className="appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-8 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none">
              <option>All</option>
              {mockBatches.filter((b) => b.status === "Active").map((b) => <option key={b.id}>{b.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Student</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Course</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Batch</th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Attendance</th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((student, i) => (
                <motion.tr key={student.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.03 * i }} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-indigo-100 text-xs font-bold text-brand-700">
                        {student.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{student.name}</p>
                        <p className="text-xs text-slate-400">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{student.course}</td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{student.batch}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <div className="w-20 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className={`h-2 rounded-full ${student.attendance >= 85 ? "bg-emerald-500" : student.attendance >= 75 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${student.attendance}%` }} />
                      </div>
                      <span className={`font-bold w-8 text-right ${attendanceColor(student.attendance)}`}>{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {student.attendance < 75 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700">
                        <AlertTriangle className="h-3 w-3" /> Alert
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">Good</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

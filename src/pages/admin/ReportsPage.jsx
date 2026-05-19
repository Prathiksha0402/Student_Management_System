import { motion } from "framer-motion";
import {
  Users, IndianRupee, CalendarCheck, TrendingUp,
  BarChart3, Award, UserPlus, BookOpen, AlertTriangle
} from "lucide-react";
import { adminStats, mockStudents, mockPayments, mockBatches } from "../../data/mockData";

const attendanceData = [
  { batch: "MERN Morning", percent: 92, count: 28 },
  { batch: "MERN Evening", percent: 85, count: 22 },
  { batch: "Python Weekend", percent: 78, count: 18 },
  { batch: "Data Science", percent: 95, count: 14 },
  { batch: "Digital Marketing", percent: 88, count: 25 },
];

const feeBreakdown = [
  { label: "MERN Stack", collected: 810000, pending: 135000 },
  { label: "Python & Django", collected: 416000, pending: 128000 },
  { label: "Data Science", collected: 200000, pending: 200000 },
  { label: "Digital Marketing", collected: 484000, pending: 0 },
];

export default function ReportsPage() {
  const totalCollected = mockPayments.reduce((s, p) => s + p.paid, 0);
  const totalPending = mockPayments.reduce((s, p) => s + p.pending, 0);
  const avgAttendance = Math.round(attendanceData.reduce((s, b) => s + b.percent, 0) / attendanceData.length);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Reports & Analytics</h1>
        <p className="text-slate-500">Institute-wide performance insights and key metrics</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Students", value: adminStats.students, icon: Users, color: "from-brand-500 to-brand-600", light: "bg-brand-50 text-brand-600" },
          { label: "Revenue Collected", value: `₹${(totalCollected / 1000).toFixed(0)}k`, icon: IndianRupee, color: "from-emerald-500 to-teal-600", light: "bg-emerald-50 text-emerald-600" },
          { label: "Avg Attendance", value: `${avgAttendance}%`, icon: CalendarCheck, color: "from-violet-500 to-indigo-600", light: "bg-violet-50 text-violet-600" },
          { label: "Placements", value: 3, icon: Award, color: "from-amber-500 to-orange-600", light: "bg-amber-50 text-amber-600" },
        ].map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * (i + 1) }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${kpi.color} p-3`}>
              <kpi.icon className="h-6 w-6 text-white" />
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900">{kpi.value}</p>
            <p className="mt-1 text-sm text-slate-500">{kpi.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Attendance by Batch */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-violet-100 p-2.5"><CalendarCheck className="h-5 w-5 text-violet-600" /></div>
            <h2 className="font-display text-lg font-bold text-slate-900">Attendance by Batch</h2>
          </div>
          <div className="space-y-4">
            {attendanceData.map((item, i) => (
              <div key={item.batch}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.batch}</span>
                  <span className={`font-bold ${item.percent < 75 ? "text-red-600" : item.percent < 85 ? "text-amber-600" : "text-emerald-600"}`}>{item.percent}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percent}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    className={`h-full rounded-full ${item.percent < 75 ? "bg-red-500" : item.percent < 85 ? "bg-amber-500" : "bg-gradient-to-r from-emerald-400 to-teal-500"}`}
                  />
                </div>
                {item.percent < 75 && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                    <AlertTriangle className="h-3 w-3" /> Below 75% threshold
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fee Collection by Course */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-100 p-2.5"><IndianRupee className="h-5 w-5 text-emerald-600" /></div>
            <h2 className="font-display text-lg font-bold text-slate-900">Fee Collection by Course</h2>
          </div>
          <div className="space-y-4">
            {feeBreakdown.map((item, i) => {
              const total = item.collected + item.pending;
              const pct = Math.round((item.collected / total) * 100);
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-600">₹{(item.collected / 1000).toFixed(0)}k</span>
                      {item.pending > 0 && <span className="text-red-400">₹{(item.pending / 1000).toFixed(0)}k pending</span>}
                    </div>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.1 * i }} className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-l-full" />
                    <div className="h-full flex-1 bg-red-100 rounded-r-full" />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{pct}% collected of ₹{(total / 1000).toFixed(0)}k total</p>
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
            <span className="text-slate-600">Grand Total Collected</span>
            <span className="font-bold text-emerald-700">₹{(totalCollected / 1000).toFixed(0)}k</span>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-red-50 p-3 text-sm">
            <span className="text-slate-600">Total Pending</span>
            <span className="font-bold text-red-600">₹{(totalPending / 1000).toFixed(0)}k</span>
          </div>
        </motion.div>
      </div>

      {/* Student Status Summary */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-brand-100 p-2.5"><Users className="h-5 w-5 text-brand-600" /></div>
          <h2 className="font-display text-lg font-bold text-slate-900">Student Overview</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-brand-50 p-4 text-center">
            <p className="text-3xl font-bold text-brand-700">{mockStudents.filter((s) => s.status === "Active").length}</p>
            <p className="text-sm text-brand-600">Active</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-center">
            <p className="text-3xl font-bold text-slate-700">{mockStudents.filter((s) => s.status === "Inactive").length}</p>
            <p className="text-sm text-slate-600">Inactive</p>
          </div>
          <div className="rounded-2xl bg-red-50 p-4 text-center">
            <p className="text-3xl font-bold text-red-700">{mockStudents.filter((s) => s.attendance < 75).length}</p>
            <p className="text-sm text-red-600">Below 75% Attendance</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4 text-center">
            <p className="text-3xl font-bold text-emerald-700">{Math.round(mockStudents.reduce((s, st) => s + st.attendance, 0) / mockStudents.length)}%</p>
            <p className="text-sm text-emerald-600">Avg Attendance</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

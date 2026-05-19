import { motion } from "framer-motion";
import {
  Users, IndianRupee, CalendarCheck, BookOpen,
  UserPlus, AlertTriangle, Award, MessageSquare
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import { managementStats, mockStudents, mockPayments, mockCertificates, mockEnquiries } from "../data/mockData";

const recentAdmissions = mockStudents.slice(0, 5);
const courseEnrollments = [
  { name: "MERN Stack", count: 50 },
  { name: "Python & Django", count: 36 },
  { name: "Data Science", count: 24 },
  { name: "Digital Marketing", count: 67 },
];

export default function SuperAdminDashboard() {
  const totalCollected = mockPayments.reduce((s, p) => s + p.paid, 0);
  const pendingFees = mockPayments.reduce((s, p) => s + p.pending, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Super Admin Dashboard
        </h1>
        <p className="text-slate-600">GRADMAZE — institute-wide analytics &amp; control</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={managementStats.students} icon={Users} />
        <StatCard label="Active Batches" value={managementStats.activeBatches} icon={UserPlus} iconColor="text-emerald-400" />
        <StatCard label="Pending Fees" value={`₹${(pendingFees / 1000).toFixed(0)}k`} icon={IndianRupee} iconColor="text-amber-400" />
        <StatCard label="Attendance Rate" value={`${managementStats.attendanceRate}%`} icon={CalendarCheck} iconColor="text-brand-400" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Courses" value={6} icon={BookOpen} />
        <StatCard label="New Enquiries" value={mockEnquiries.filter((e) => e.status === "New").length} icon={MessageSquare} />
        <StatCard label="Placements" value={managementStats.placements} icon={Award} iconColor="text-violet-400" />
        <StatCard label="Certificates Issued" value={mockCertificates.filter((c) => c.status === "Active").length} icon={Award} iconColor="text-accent" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-slate-900">Recent Admissions</h2>
          <ul className="mt-4 space-y-3">
            {recentAdmissions.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                    {s.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <span className="text-sm font-medium text-slate-900">{s.name}</span>
                </div>
                <span className="text-xs text-slate-400">{s.id}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-slate-900">Course Enrollments</h2>
          <ul className="mt-4 space-y-4">
            {courseEnrollments.map((c) => (
              <li key={c.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-slate-600">{c.name}</span>
                  <span className="font-bold text-brand-600">{c.count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(c.count / 100) * 100}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
                </div>
              </li>
            ))}
          </ul>
          {(managementStats.attendanceRate < 75) && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-700">
              <AlertTriangle className="h-4 w-4" />
              Attendance below 75% — review batches
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

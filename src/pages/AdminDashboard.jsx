import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Users, GraduationCap, Layers, IndianRupee,
  MessageSquare, Settings, UserPlus, BookOpen,
  CalendarCheck, Award, BarChart3, AlertTriangle
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import { mockStudents, mockPayments, mockEnquiries, mockCertificates } from "../data/mockData";

const quickLinks = [
  { to: "/dashboard/admin/students", label: "Admissions", icon: UserPlus, color: "from-brand-500 to-brand-600" },
  { to: "/dashboard/admin/courses", label: "Courses", icon: BookOpen, color: "from-indigo-500 to-violet-600" },
  { to: "/dashboard/admin/fees", label: "Fees", icon: IndianRupee, color: "from-emerald-500 to-teal-600" },
  { to: "/dashboard/admin/attendance", label: "Attendance", icon: CalendarCheck, color: "from-amber-500 to-orange-600" },
  { to: "/dashboard/admin/enquiries", label: "Enquiries", icon: MessageSquare, color: "from-rose-500 to-pink-600" },
  { to: "/dashboard/admin/reports", label: "Reports", icon: BarChart3, color: "from-slate-600 to-slate-700" },
];

const recentPayments = mockPayments.filter((p) => p.status !== "Paid").slice(0, 4);

export default function AdminDashboard() {
  const totalCollected = mockPayments.reduce((s, p) => s + p.paid, 0);
  const pendingFees = mockPayments.reduce((s, p) => s + p.pending, 0);
  const overdueCount = mockPayments.filter((p) => p.status === "Overdue").length;
  const avgAttendance = Math.round(mockStudents.reduce((s, st) => s + st.attendance, 0) / mockStudents.length);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Admin Control Center
        </h1>
        <p className="text-slate-600">GRADMAZE — admissions, fees &amp; operations</p>
      </motion.div>

      {/* KPI Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Students" value={mockStudents.length} icon={Users} delay={0.05} />
        <StatCard label="Active Courses" value={6} icon={GraduationCap} iconColor="text-brand-400" delay={0.1} />
        <StatCard label="Avg Attendance" value={`${avgAttendance}%`} icon={Layers} iconColor="text-violet-400" delay={0.15} />
        <StatCard label="Fee Collected" value={`₹${(totalCollected / 1000).toFixed(0)}k`} icon={IndianRupee} iconColor="text-emerald-400" delay={0.2} />
        <StatCard label="Pending Fees" value={`₹${(pendingFees / 1000).toFixed(0)}k`} icon={IndianRupee} iconColor="text-amber-400" delay={0.25} />
        <StatCard label="New Enquiries" value={mockEnquiries.filter((e) => e.status === "New").length} icon={MessageSquare} iconColor="text-rose-400" delay={0.3} />
      </div>

      {/* Alerts */}
      {(overdueCount > 0) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
          <p className="text-sm text-red-700"><strong>{overdueCount} students</strong> have overdue payments. <Link to="/dashboard/admin/fees" className="underline font-semibold">View Fees →</Link></p>
        </motion.div>
      )}

      {/* Quick Links */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Quick Access</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link, i) => (
            <motion.div key={link.to} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
              <Link to={link.to} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${link.color} text-white shadow-sm`}>
                  <link.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 group-hover:text-brand-600 transition-colors">{link.label}</p>
                  <p className="text-xs text-slate-400">Manage →</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Pending Payments */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Pending Payments</h2>
          <Link to="/dashboard/admin/fees" className="text-sm font-medium text-brand-600 hover:text-brand-700">View all →</Link>
        </div>
        <ul className="space-y-3">
          {recentPayments.map((p) => (
            <li key={p.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                  {p.studentName.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{p.studentName}</p>
                  <p className="text-xs text-slate-400">{p.course}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-600">₹{p.pending.toLocaleString()}</p>
                <span className={`text-xs font-semibold ${p.status === "Overdue" ? "text-red-500" : "text-amber-600"}`}>{p.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

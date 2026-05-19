import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IndianRupee, Search, Plus, X, ChevronDown,
  CheckCircle2, AlertTriangle, Clock, TrendingUp, Filter
} from "lucide-react";
import { mockPayments } from "../../data/mockData";

const statusStyles = {
  Paid: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2, iconColor: "text-emerald-500" },
  Partial: { bg: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, iconColor: "text-amber-500" },
  Overdue: { bg: "bg-red-100 text-red-700 border-red-200", icon: AlertTriangle, iconColor: "text-red-500" },
};

function PaymentModal({ student, onClose }) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("UPI");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        <h2 className="font-display text-xl font-bold text-slate-900">Record Payment</h2>
        <div className="mt-2 rounded-xl bg-slate-50 p-3">
          <p className="font-semibold text-slate-900">{student.studentName}</p>
          <p className="text-sm text-slate-500">{student.studentId} · {student.course}</p>
          <div className="mt-2 flex gap-4 text-sm">
            <span className="text-slate-600">Total: <strong className="text-slate-900">₹{student.total.toLocaleString()}</strong></span>
            <span className="text-slate-600">Pending: <strong className="text-red-600">₹{student.pending.toLocaleString()}</strong></span>
          </div>
        </div>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`Max: ₹${student.pending.toLocaleString()}`}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Payment Method</label>
            <div className="relative">
              <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none">
                <option>Cash</option>
                <option>UPI</option>
                <option>Razorpay</option>
                <option>Bank Transfer</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-2.5 text-sm font-semibold text-white">Record Payment</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function FeesPage() {
  const [payments] = useState(mockPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const totalCollected = payments.reduce((s, p) => s + p.paid, 0);
  const totalPending = payments.reduce((s, p) => s + p.pending, 0);
  const overdueCount = payments.filter((p) => p.status === "Overdue").length;

  const filtered = payments.filter((p) => {
    const matchSearch = p.studentName.toLowerCase().includes(search.toLowerCase()) || p.studentId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <AnimatePresence>
        {selectedStudent && <PaymentModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />}
      </AnimatePresence>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Fees Management</h1>
          <p className="text-slate-500">Track payments, installments and outstanding dues</p>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3"><TrendingUp className="h-6 w-6 text-emerald-600" /></div>
            <div>
              <p className="text-sm text-slate-500">Total Collected</p>
              <p className="text-2xl font-bold text-emerald-700">₹{(totalCollected / 1000).toFixed(0)}k</p>
            </div>
          </div>
          <div className="mt-4 h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" style={{ width: `${(totalCollected / (totalCollected + totalPending)) * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-400">{Math.round((totalCollected / (totalCollected + totalPending)) * 100)}% of total</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-amber-100 p-3"><Clock className="h-6 w-6 text-amber-600" /></div>
            <div>
              <p className="text-sm text-slate-500">Pending Amount</p>
              <p className="text-2xl font-bold text-amber-700">₹{(totalPending / 1000).toFixed(0)}k</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">{payments.filter((p) => p.status === "Partial").length} students with partial payment</p>
        </div>
        <div className="rounded-3xl border border-red-100 bg-red-50 p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-red-100 p-3"><AlertTriangle className="h-6 w-6 text-red-600" /></div>
            <div>
              <p className="text-sm text-red-600">Overdue Accounts</p>
              <p className="text-2xl font-bold text-red-700">{overdueCount}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-red-500">Immediate follow-up required</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search student name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          {["All", "Paid", "Partial", "Overdue"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${statusFilter === s ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}>{s}</button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Student</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Course</th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Total</th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Paid</th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Pending</th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Next Due</th>
                <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p, i) => {
                const style = statusStyles[p.status];
                const StatusIcon = style.icon;
                return (
                  <motion.tr key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-xs font-bold text-brand-700">
                          {p.studentName.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{p.studentName}</p>
                          <p className="text-xs text-slate-400">{p.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{p.course}</td>
                    <td className="px-6 py-4 text-right font-medium text-slate-900">₹{p.total.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-semibold text-emerald-600">₹{p.paid.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-semibold text-red-600">₹{p.pending.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.bg}`}>
                        <StatusIcon className={`h-3 w-3 ${style.iconColor}`} />
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{p.nextDue || "—"}</td>
                    <td className="px-6 py-4 text-center">
                      {p.pending > 0 && (
                        <button
                          onClick={() => setSelectedStudent(p)}
                          className="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100 flex items-center gap-1 mx-auto"
                        >
                          <Plus className="h-3 w-3" /> Pay
                        </button>
                      )}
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

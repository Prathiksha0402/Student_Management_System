import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck, ChevronDown, CheckCircle2, XCircle, Clock, Save, Users } from "lucide-react";
import { mockAttendanceSession, mockBatches } from "../../data/mockData";

const statusConfig = {
  Present: { bg: "bg-emerald-100 text-emerald-700 border-emerald-300", icon: CheckCircle2, iconColor: "text-emerald-600" },
  Absent: { bg: "bg-red-100 text-red-700 border-red-300", icon: XCircle, iconColor: "text-red-600" },
  Late: { bg: "bg-amber-100 text-amber-700 border-amber-300", icon: Clock, iconColor: "text-amber-600" },
};

export default function TrainerAttendancePage() {
  const [selectedBatch, setSelectedBatch] = useState("MERN Morning Batch");
  const [session, setSession] = useState(mockAttendanceSession.students.map((s) => ({ ...s })));
  const [saved, setSaved] = useState(false);

  const presentCount = session.filter((s) => s.status === "Present").length;
  const absentCount = session.filter((s) => s.status === "Absent").length;
  const lateCount = session.filter((s) => s.status === "Late").length;

  const updateStatus = (id, status) => {
    setSession((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    setSaved(false);
  };

  const markAll = (status) => {
    setSession((prev) => prev.map((s) => ({ ...s, status })));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Mark Attendance</h1>
          <p className="text-slate-500">Session-wise attendance tracking for your batches</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <CalendarCheck className="h-4 w-4 text-brand-500" />
          <span className="text-sm font-medium text-slate-700">{mockAttendanceSession.date}</span>
        </div>
      </motion.div>

      {/* Batch Selector */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Select Batch</label>
        <div className="relative w-full max-w-xs">
          <select value={selectedBatch} onChange={(e) => setSelectedBatch(e.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none">
            {mockBatches.filter((b) => b.status === "Active").map((b) => (
              <option key={b.id}>{b.name}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-4 gap-3">
        {[
          { label: "Total", value: session.length, color: "text-slate-900", bg: "bg-white border-slate-200" },
          { label: "Present", value: presentCount, color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" },
          { label: "Absent", value: absentCount, color: "text-red-700", bg: "bg-red-50 border-red-200" },
          { label: "Late", value: lateCount, color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl border p-4 text-center shadow-sm ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Progress Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Attendance Rate</span>
          <span className="font-bold text-emerald-600">{Math.round(((presentCount + lateCount * 0.5) / session.length) * 100)}%</span>
        </div>
        <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
          <motion.div animate={{ width: `${(presentCount / session.length) * 100}%` }} className="h-full bg-emerald-500" />
          <motion.div animate={{ width: `${(lateCount / session.length) * 100}%` }} className="h-full bg-amber-400" />
        </div>
        <div className="mt-2 flex gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />Present</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />Late</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-slate-200" />Absent</span>
        </div>
      </div>

      {/* Quick Mark All */}
      <div className="flex flex-wrap gap-3">
        <span className="self-center text-sm text-slate-500 font-medium">Mark all as:</span>
        {["Present", "Absent", "Late"].map((s) => (
          <button key={s} onClick={() => markAll(s)} className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${statusConfig[s].bg} hover:opacity-80`}>
            {s}
          </button>
        ))}
      </div>

      {/* Student List */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center gap-3">
          <Users className="h-5 w-5 text-slate-400" />
          <span className="font-display font-semibold text-slate-900">{selectedBatch}</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {session.map((student, i) => {
            const config = statusConfig[student.status];
            const StatusIcon = config.icon;
            return (
              <motion.li key={student.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-indigo-100 text-sm font-bold text-brand-700">
                    {student.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{student.name}</p>
                    <p className="text-xs text-slate-400">{student.id}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {["Present", "Absent", "Late"].map((s) => {
                    const cfg = statusConfig[s];
                    const Icon = cfg.icon;
                    return (
                      <button
                        key={s}
                        onClick={() => updateStatus(student.id, s)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold flex items-center gap-1 transition ${student.status === s ? cfg.bg + " shadow-sm" : "border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300"}`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${student.status === s ? cfg.iconColor : ""}`} />
                        {s}
                      </button>
                    );
                  })}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </motion.div>

      {/* Save Button */}
      <AnimatePresence>
        <motion.div className="sticky bottom-4 flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold text-white shadow-lg transition ${saved ? "bg-emerald-500 shadow-emerald-500/30" : "bg-gradient-to-r from-brand-500 to-brand-600 shadow-brand-500/30 hover:from-brand-600 hover:to-brand-700"}`}
          >
            {saved ? <><CheckCircle2 className="h-5 w-5" /> Saved!</> : <><Save className="h-5 w-5" /> Save Attendance</>}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

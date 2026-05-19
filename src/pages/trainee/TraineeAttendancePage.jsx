import { motion } from "framer-motion";
import SwipeAttendance from "../../components/dashboard/SwipeAttendance";
import { traineeAttendance } from "../../data/mockData";

const history = [
  { date: "May 16", status: "Present", in: "09:05", out: "06:12" },
  { date: "May 15", status: "Late", in: "09:42", out: "06:00" },
  { date: "May 14", status: "Present", in: "09:10", out: "06:15" },
  { date: "May 13", status: "Leave", in: "—", out: "—" },
];

export default function TraineeAttendancePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900">Attendance</h1>
        <p className="text-slate-600">Swipe check-in, history & leave requests</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <p className="mb-4 text-sm text-slate-400">
          Monthly: {traineeAttendance.percentage}% ({traineeAttendance.present}/
          {traineeAttendance.total} days)
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <SwipeAttendance mode="check-in" />
          <SwipeAttendance mode="check-out" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Recent History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Check In</th>
                <th className="pb-3">Check Out</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row) => (
                <tr key={row.date} className="border-b border-slate-200">
                  <td className="py-3 text-slate-900">{row.date}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-lg px-2 py-0.5 text-xs font-medium ${
                        row.status === "Present"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : row.status === "Late"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-violet-500/20 text-violet-300"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">{row.in}</td>
                  <td className="py-3 text-slate-400">{row.out}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Apply Leave</h2>
        <form className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-slate-500">Leave Type</label>
            <select className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900">
              <option>Sick Leave</option>
              <option>Personal Leave</option>
              <option>Emergency Leave</option>
              <option>Internship Leave</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-500">From Date</label>
            <input
              type="date"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs text-slate-500">Reason</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900"
              placeholder="Describe your reason..."
            />
          </div>
          <button
            type="button"
            className="rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-500 sm:col-span-2"
          >
            Submit Leave Request
          </button>
        </form>
      </motion.div>
    </div>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Users,
  CalendarCheck,
  ClipboardList,
  Palmtree,
  Upload,
  UserCheck,
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import { trainerStats } from "../data/mockData";

const actions = [
  { label: "Mark Attendance", icon: UserCheck, to: "/dashboard/trainer/attendance" },
  { label: "Assign Tasks", icon: ClipboardList, to: "/dashboard/trainer/tasks" },
  { label: "Upload Notes", icon: Upload, to: "/dashboard/trainer/notes" },
  { label: "Approve Leave", icon: Palmtree, to: "/dashboard/trainer/attendance" },
];

const pendingLeaves = [
  { name: "Rahul Sharma", type: "Sick Leave", dates: "May 18–19" },
  { name: "Anita Patel", type: "Personal", dates: "May 20" },
];

export default function TrainerDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Trainer Dashboard
        </h1>
        <p className="text-slate-600">Batch overview & daily operations</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Batches" value={trainerStats.batches} icon={Users} delay={0.05} />
        <StatCard
          label="Total Students"
          value={trainerStats.students}
          icon={Users}
          iconColor="text-brand-400"
          delay={0.1}
        />
        <StatCard
          label="Present Today"
          value={trainerStats.presentToday}
          icon={CalendarCheck}
          iconColor="text-emerald-400"
          delay={0.15}
        />
        <StatCard
          label="Pending Leaves"
          value={trainerStats.pendingLeaves}
          icon={Palmtree}
          iconColor="text-amber-400"
          delay={0.2}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white p-6 shadow-sm"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">Quick Actions</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-brand-500/30 hover:bg-brand-500/10"
              >
                <a.icon className="h-6 w-6 text-brand-400" />
                <span className="text-center text-xs font-medium text-slate-700">
                  {a.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-white p-6 shadow-sm"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">
            Leave Approval Requests
          </h2>
          <ul className="mt-4 space-y-3">
            {pendingLeaves.map((leave) => (
              <li
                key={leave.name}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{leave.name}</p>
                  <p className="text-xs text-slate-500">
                    {leave.type} · {leave.dates}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-300"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-300"
                  >
                    Reject
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <h2 className="font-display text-lg font-bold text-slate-900">
          Student Attendance Summary
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Batch A: 16/18 present · Batch B: 14/15 present · Batch C: 14/15 present
        </p>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "91%" }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-brand-500"
          />
        </div>
      </motion.div>
    </div>
  );
}

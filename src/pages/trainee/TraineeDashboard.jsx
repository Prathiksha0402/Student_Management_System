import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  ClipboardList,
  BookOpen,
  Wallet,
  GraduationCap,
  Palmtree,
  Calendar,
  MessageCircle,
  FileText,
  ChevronRight,
  Megaphone,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/dashboard/StatCard";
import SwipeAttendance from "../../components/dashboard/SwipeAttendance";
import {
  traineeAttendance,
  todayTasks,
  pendingNotes,
  feeStatus,
  courseDetails,
  leaveStatus,
  upcomingEvents,
  announcements,
} from "../../data/mockData";

const quickActions = [
  { label: "Apply Leave", icon: Palmtree, to: "/dashboard/trainee/attendance", color: "text-amber-400" },
  { label: "View Notes", icon: BookOpen, to: "/dashboard/trainee/notes", color: "text-violet-400" },
  { label: "Contact Trainer", icon: MessageCircle, to: "#", color: "text-emerald-400" },
  { label: "My Tasks", icon: ClipboardList, to: "/dashboard/trainee/tasks", color: "text-brand-400" },
];

const priorityColors = {
  high: "bg-red-500/20 text-red-300",
  medium: "bg-amber-500/20 text-amber-300",
  low: "bg-slate-500/20 text-slate-300",
};

export default function TraineeDashboard() {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <p className="text-sm text-brand-500">{greeting},</p>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {user?.name}
        </h1>
        <p className="mt-1 text-slate-600">
          {user?.studentId} · {user?.batch}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          label="Attendance This Month"
          value={`${traineeAttendance.percentage}%`}
          icon={CalendarCheck}
          iconColor="text-emerald-400"
          trend={`${traineeAttendance.present}/${traineeAttendance.total} days`}
          delay={0.1}
        />
        <StatCard
          label="Today's Tasks"
          value={todayTasks.length}
          icon={ClipboardList}
          iconColor="text-amber-400"
          delay={0.15}
        />
        <StatCard
          label="Pending Notes"
          value={pendingNotes.length}
          icon={BookOpen}
          iconColor="text-violet-400"
          delay={0.2}
        />
        <StatCard
          label="Fee Pending"
          value={`₹${(feeStatus.pending / 1000).toFixed(0)}k`}
          icon={Wallet}
          iconColor="text-brand-400"
          delay={0.25}
        />
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">
              Attendance — Today
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Status:{" "}
              <span className="capitalize text-emerald-400">
                {traineeAttendance.todayStatus}
              </span>
              {traineeAttendance.checkIn && (
                <span> · Check-in {traineeAttendance.checkIn}</span>
              )}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <SwipeAttendance mode="check-in" />
              <SwipeAttendance mode="check-out" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Today&apos;s Tasks
              </h2>
              <Link
                to="/dashboard/trainee/tasks"
                className="text-sm text-brand-400 hover:text-brand-300"
              >
                View all
              </Link>
            </div>
            <ul className="space-y-3">
              {todayTasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div>
                    <p className="font-medium text-slate-900">{task.title}</p>
                    <p className="text-xs text-slate-500">{task.deadline}</p>
                  </div>
                  <span
                    className={`rounded-lg px-2 py-1 text-xs font-medium capitalize ${priorityColors[task.priority]}`}
                  >
                    {task.priority}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
              Pending Notes
            </h2>
            <ul className="space-y-2">
              {pendingNotes.map((note) => (
                <li
                  key={note.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <FileText className="h-5 w-5 shrink-0 text-brand-400" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {note.title}
                    </p>
                    <p className="text-xs text-slate-500">{note.category}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-600" />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">Quick Actions</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center transition hover:border-brand-500/30 hover:bg-brand-500/10"
                >
                  <action.icon className={`h-6 w-6 ${action.color}`} />
                  <span className="text-xs font-medium text-slate-700">
                    {action.label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Wallet className="h-5 w-5 text-accent" />
              Fee Status
            </h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Total</span>
                <span className="text-slate-900">₹{feeStatus.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Paid</span>
                <span className="text-emerald-400">
                  ₹{feeStatus.paid.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Pending</span>
                <span className="text-amber-400">
                  ₹{feeStatus.pending.toLocaleString()}
                </span>
              </div>
              <p className="pt-2 text-xs text-slate-500">
                Next due: {feeStatus.nextDue}
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(feeStatus.paid / feeStatus.total) * 100}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.22 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <GraduationCap className="h-5 w-5 text-brand-400" />
              Course Details
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              {[
                ["Course", courseDetails.name],
                ["Duration", courseDetails.duration],
                ["Trainer", courseDetails.trainer],
                ["Internship", courseDetails.internshipStatus],
                ["Placement", courseDetails.placementStatus],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="text-right font-medium text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.26 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Palmtree className="h-5 w-5 text-amber-400" />
              Leave Balance
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Sick: {leaveStatus.balance.sick} · Personal:{" "}
              {leaveStatus.balance.personal}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Calendar className="h-5 w-5 text-violet-400" />
              Upcoming Events
            </h2>
            <ul className="mt-4 space-y-3">
              {upcomingEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="text-sm font-medium text-slate-900">{ev.title}</p>
                  <p className="text-xs text-slate-500">
                    {ev.date} · {ev.time}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.34 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Megaphone className="h-5 w-5 text-accent" />
              Announcements
            </h2>
            <ul className="mt-4 space-y-2">
              {announcements.map((a) => (
                <li key={a.id} className="text-sm">
                  <p className="font-medium text-slate-900">{a.title}</p>
                  <p className="text-xs text-slate-500">{a.time}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

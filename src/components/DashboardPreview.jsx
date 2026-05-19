import { motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Clock,
  TrendingUp,
  Wallet,
} from "lucide-react";

const stats = [
  { label: "Present Today", value: "94%", icon: CheckCircle2, color: "text-emerald-400" },
  { label: "Pending Tasks", value: "3", icon: Clock, color: "text-amber-400" },
  { label: "Fee Status", value: "Paid", icon: Wallet, color: "text-brand-400" },
  { label: "Performance", value: "+12%", icon: TrendingUp, color: "text-violet-400" },
];

export default function DashboardPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-500/20 to-accent/10 blur-2xl animate-pulse-glow" />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-3xl glass-strong p-1 shadow-2xl"
      >
        <div className="rounded-[22px] bg-slate-900/90 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Welcome back
              </p>
              <p className="font-display text-lg font-bold text-white">
                Trainee Dashboard
              </p>
            </div>
            <button
              type="button"
              className="relative rounded-xl bg-white/5 p-2.5"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5 text-slate-400" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent animate-pulse" />
            </button>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2 sm:gap-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-white/5 bg-white/5 p-3 sm:p-4"
              >
                <stat.icon className={`mb-2 h-4 w-4 ${stat.color}`} />
                <p className="font-display text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="text-[10px] text-slate-500 sm:text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Swipe Check-In</p>
            <div className="relative flex h-14 cursor-grab items-center overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600/40 to-brand-500/20 active:cursor-grabbing">
              <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-brand-200/80">
                Swipe to Check In →
              </div>
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 120 }}
                className="z-10 ml-1 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg"
              >
                <CheckCircle2 className="h-6 w-6 text-white" />
              </motion.div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            {["Tasks", "Notes", "Leave"].map((tab, i) => (
              <span
                key={tab}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  i === 0
                    ? "bg-brand-500/20 text-brand-300"
                    : "text-slate-500"
                }`}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

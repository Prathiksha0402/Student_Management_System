import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CalendarCheck,
  ClipboardList,
  Users,
} from "lucide-react";
import DashboardPreview from "./DashboardPreview";

const pills = [
  { icon: CalendarCheck, label: "Smart Attendance" },
  { icon: ClipboardList, label: "Tasks & Notes" },
  { icon: Users, label: "Multi-Role Access" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-200"
          >
            <Sparkles className="h-4 w-4 text-accent " />
            <span className="text-indigo-950">Student Management System</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-700 via-cyan-400 to-cyan-300 bg-clip-text text-transparent">
              Gradmaze IT Hub
            </h1>
            <br />
            <span className="text-slate-900">Train Smarter. Manage Better.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg"
          >
            A centralized platform for trainees, trainers, admins, and
            management — automate attendance, tasks, fees, leave, and
            communication in one premium workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {pills.map((pill, i) => (
              <motion.span
                key={pill.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-slate-700"
              >
                <pill.icon className="h-4 w-4 text-brand-400" />
                {pill.label}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              to="/login"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 px-8 py-4 font-display text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition hover:shadow-brand-500/50"
            >
              Launch Dashboard
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#modules"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 px-8 py-4 font-semibold text-slate-900 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Explore Modules
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import {
  Home,
  CalendarCheck,
  UserCircle,
  BookOpen,
  MapPin,
  CreditCard,
  MessageSquare,
} from "lucide-react";

const modules = [
  {
    icon: Home,
    title: "Home Dashboard",
    desc: "Notifications, announcements, daily attendance & upcoming tasks.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: CalendarCheck,
    title: "Attendance",
    desc: "Swipe check-in/out, GPS tracking, leave requests & monthly reports.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: UserCircle,
    title: "Profile",
    desc: "Personal details, fee history, terms & secure logout.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: BookOpen,
    title: "Notes & Tasks",
    desc: "Upload notes, assign tasks, submit work & trainer feedback.",
    color: "from-amber-500 to-orange-500",
  },
];

const extras = [
  { icon: MapPin, label: "GPS Attendance" },
  { icon: CreditCard, label: "Fee Tracking" },
  { icon: MessageSquare, label: "Alerts & Comms" },
];

export default function Modules() {
  return (
    <section id="modules" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Core Modules
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Everything in One Platform
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl glass p-6"
            >
              <div
                className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br ${mod.color} p-3 shadow-lg`}
              >
                <mod.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {mod.desc}
              </p>
              <div
                className={`absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${mod.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {extras.map((item, i) => (
            <motion.span
              key={item.label}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-600"
            >
              <item.icon className="h-4 w-4 text-brand-400" />
              {item.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

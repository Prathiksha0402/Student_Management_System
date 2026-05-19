import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Shield,
  BarChart3,
  Fingerprint,
  FileText,
  IndianRupee,
  Calendar,
} from "lucide-react";

const roles = [
  {
    id: "trainee",
    title: "Trainee",
    icon: User,
    gradient: "from-emerald-500/20 to-teal-600/5",
    border: "border-emerald-500/30",
    iconColor: "text-emerald-700",
    features: [
      "Swipe Check-In / Out",
      "Today's Tasks & Notes",
      "Fee & Leave Status",
      "Contact Trainer",
    ],
  },
  {
    id: "trainer",
    title: "Trainer",
    icon: GraduationCap,
    gradient: "from-brand-500/20 to-blue-600/5",
    border: "border-brand-500/30",
    iconColor: "text-brand-700",
    features: [
      "Batch Overview",
      "Mark Attendance",
      "Assign Tasks & Notes",
      "Approve Leave",
    ],
  },
  {
    id: "admin",
    title: "Admin",
    icon: Shield,
    gradient: "from-violet-500/20 to-purple-600/5",
    border: "border-violet-500/30",
    iconColor: "text-violet-700",
    features: [
      "User Management",
      "System Settings",
      "Full System Control",
      "Notifications",
    ],
  },
  {
    id: "management",
    title: "Management",
    icon: BarChart3,
    gradient: "from-amber-500/20 to-orange-600/5",
    border: "border-amber-500/30",
    iconColor: "text-amber-700",
    features: [
      "Revenue Summary",
      "Attendance Analytics",
      "Placement Statistics",
      "Reports & Insights",
    ],
  },
];

const quickIcons = [Fingerprint, FileText, IndianRupee, Calendar];

export default function RoleDashboards() {
  return (
    <section id="dashboards" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Role-Based Dashboards
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Built for Every Team Member
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Personalized home screens with animations, quick actions, and
            real-time insights for trainees, trainers, admins, and management.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {roles.map((role, index) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-3xl border ${role.border} bg-gradient-to-br ${role.gradient} p-6 sm:p-8`}
            >
              <motion.div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="relative">
                <div className="mb-5 flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl glass">
                    <role.icon className={`h-7 w-7 ${role.iconColor}`} />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-black">
                    {role.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {role.features.map((feature, fi) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + fi * 0.06 }}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ${role.iconColor}`}
                      >
                        {(() => {
                          const Icon = quickIcons[fi % quickIcons.length];
                          return <Icon className="h-4 w-4" />;
                        })()}
                      </span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                <motion.div whileHover={{ x: 4 }}>
                  <Link
                    to="/login"
                    className="mt-6 inline-flex items-center text-sm font-semibold text-white/90 hover:text-white"
                  >
                    View {role.title} Dashboard →
                  </Link>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

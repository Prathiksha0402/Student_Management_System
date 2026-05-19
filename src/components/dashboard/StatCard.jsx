import { motion } from "framer-motion";



export default function StatCard({
  label,
  value,
  icon: Icon,
  iconColor = "text-brand-400",
  delay = 0,
  trend,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex items-start justify-between">
        <span className={`rounded-xl bg-slate-100 p-2.5 ${iconColor}`}>
          <Icon className="h-5 w-5" />
        </span>
        {trend && (
          <span className="text-xs font-medium text-emerald-600">{trend}</span>
        )}
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-0.5 text-xs text-slate-500">{label}</p>
    </motion.div>
  );
}

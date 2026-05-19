import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Layers,
  IndianRupee,
  TrendingUp,
  Award,
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import { managementStats } from "../data/mockData";

export default function ManagementDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Management Analytics
        </h1>
        <p className="text-slate-600">Revenue, placements & performance insights</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Students" value={managementStats.students} icon={Users} />
        <StatCard
          label="Trainers"
          value={managementStats.trainers}
          icon={GraduationCap}
          iconColor="text-brand-400"
        />
        <StatCard
          label="Active Batches"
          value={managementStats.activeBatches}
          icon={Layers}
          iconColor="text-violet-400"
        />
        <StatCard
          label="Revenue"
          value={`₹${(managementStats.revenue / 100000).toFixed(1)}L`}
          icon={IndianRupee}
          iconColor="text-emerald-400"
        />
        <StatCard
          label="Attendance Rate"
          value={`${managementStats.attendanceRate}%`}
          icon={TrendingUp}
          iconColor="text-amber-400"
          trend="+3% vs last month"
        />
        <StatCard
          label="Placements"
          value={managementStats.placements}
          icon={Award}
          iconColor="text-accent"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <h2 className="font-display text-xl font-bold text-slate-900">
          Placement Statistics
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            { label: "Placed", value: "78%", color: "from-emerald-500 to-teal-500" },
            { label: "In Process", value: "15%", color: "from-brand-500 to-blue-500" },
            { label: "Pending", value: "7%", color: "from-amber-500 to-orange-500" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div
                className={`mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} font-display text-xl font-bold text-white`}
              >
                {item.value}
              </div>
              <p className="text-sm text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

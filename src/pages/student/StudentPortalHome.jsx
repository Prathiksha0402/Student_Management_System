import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, ChevronRight, IndianRupee } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import ServiceGrid from "../../components/portal/ServiceGrid";
import DigitalIdCard from "../../components/portal/DigitalIdCard";
import api from "../../lib/api";
import { feeStatus, traineeAttendance } from "../../data/mockData";
import { categoryColors } from "../../data/camuPortalData";


export default function StudentPortalHome() {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api
      .get("/announcements")
      .then((res) => setAlerts(res.data.data.slice(0, 3)))
      .catch(() =>
        setAlerts([
          {
            _id: "1",
            title: "Fee due reminder",
            message: "Clear pending fees before due date.",
            category: "fees",
            createdAt: new Date().toISOString(),
          },
        ])
      );
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <p className="text-sm text-brand-600">{greeting},</p>
        <h1 className="font-display text-2xl font-bold text-slate-800">{user?.name}</h1>
        <p className="text-sm text-slate-500">
          Welcome to your campus portal — like MyCamu, all info in one place.
        </p>
      </motion.div>

      {(feeStatus.pending > 0 || traineeAttendance.percentage < 75) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {feeStatus.pending > 0 && (
            <Link
              to="/dashboard/student/fees"
              className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4"
            >
              <IndianRupee className="h-8 w-8 text-amber-600" />
              <div className="flex-1">
                <p className="font-semibold text-amber-900">Fee payment due</p>
                <p className="text-sm text-amber-700">₹{feeStatus.pending.toLocaleString()} pending</p>
              </div>
              <ChevronRight className="h-5 w-5 text-amber-600" />
            </Link>
          )}
          {traineeAttendance.percentage < 75 && (
            <Link
              to="/dashboard/student/attendance"
              className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4"
            >
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div className="flex-1">
                <p className="font-semibold text-red-900">Attendance alert</p>
                <p className="text-sm text-red-700">Below 75% — meet your trainer</p>
              </div>
              <ChevronRight className="h-5 w-5 text-red-600" />
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="mb-3 font-display text-lg font-bold text-slate-800">Services</h2>
            <ServiceGrid />
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-800">Latest alerts</h2>
              <Link to="/dashboard/student/announcements" className="text-sm font-medium text-brand-600">
                View all
              </Link>
            </div>
            <ul className="space-y-3">
              {alerts.map((a) => (
                <li
                  key={a._id}
                  className={`rounded-xl border p-3 ${categoryColors[a.category] || categoryColors.general}`}
                >
                  <p className="font-semibold">{a.title}</p>
                  <p className="mt-1 text-sm opacity-90">{a.message}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4">
          <DigitalIdCard />
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase text-slate-500">Quick stats</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-center">
                <p className="text-2xl font-bold text-emerald-700">{traineeAttendance.percentage}%</p>
                <p className="text-xs text-emerald-600">Attendance</p>
              </div>
              <div className="rounded-xl bg-brand-50 p-3 text-center">
                <p className="text-2xl font-bold text-brand-700">3</p>
                <p className="text-xs text-brand-600">Assignments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

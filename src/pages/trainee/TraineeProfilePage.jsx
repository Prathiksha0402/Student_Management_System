import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { courseDetails, feeStatus } from "../../data/mockData";
import { Mail, Phone, User } from "lucide-react";

export default function TraineeProfilePage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900">Profile</h1>
        <p className="text-slate-600">Personal & academic details</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-3xl bg-white p-8 shadow-sm sm:flex-row sm:items-start sm:gap-8"
      >
        <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-3xl font-bold text-white">
          {user?.name.charAt(0)}
        </span>
        <div className="mt-6 text-center sm:mt-0 sm:text-left">
          <h2 className="font-display text-2xl font-bold text-slate-900">{user?.name}</h2>
          <p className="text-brand-500">{user?.studentId}</p>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <Mail className="h-4 w-4" /> {user?.email}
            </p>
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <Phone className="h-4 w-4" /> +91 98765 43210
            </p>
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <User className="h-4 w-4" /> Trainer: {courseDetails.trainer}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-3xl bg-white p-6 shadow-sm"
        >
          <h3 className="font-display font-bold text-slate-900">Academic Details</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Course</dt>
              <dd className="text-slate-900">{courseDetails.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Batch</dt>
              <dd className="text-slate-900">{user?.batch}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Joined</dt>
              <dd className="text-slate-900">{courseDetails.joiningDate}</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-white p-6 shadow-sm"
        >
          <h3 className="font-display font-bold text-slate-900">Fee Details</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Total</dt>
              <dd className="text-slate-900">₹{feeStatus.total.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Paid</dt>
              <dd className="text-emerald-400">₹{feeStatus.paid.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Pending</dt>
              <dd className="text-amber-400">₹{feeStatus.pending.toLocaleString()}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-200"
          >
            Download Receipt
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <h3 className="font-display font-bold text-slate-900">Change Password</h3>
        <form className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            type="password"
            placeholder="Current password"
            className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900"
          />
          <input
            type="password"
            placeholder="New password"
            className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900"
          />
          <button
            type="button"
            className="rounded-xl bg-brand-600 py-3 font-semibold text-white sm:col-span-2"
          >
            Update Password
          </button>
        </form>
      </motion.div>
    </div>
  );
}

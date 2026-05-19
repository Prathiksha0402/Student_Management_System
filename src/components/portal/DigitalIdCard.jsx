import { motion } from "framer-motion";
import { GraduationCap, QrCode } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function DigitalIdCard() {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8" />
          <div>
            <p className="text-xs font-medium text-brand-100">GRADMAZE IT Hub</p>
            <p className="text-[10px] text-brand-200">Student Digital ID</p>
          </div>
        </div>
        <QrCode className="h-10 w-10 text-white/80" />
      </div>
      <div className="mt-5 flex items-end gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 text-2xl font-bold backdrop-blur">
          {user?.name?.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-bold">{user?.name}</p>
          <p className="text-sm text-brand-100">{user?.studentId || "GMZ-STUDENT"}</p>
          <p className="mt-1 truncate text-xs text-brand-200">{user?.email}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-between border-t border-white/20 pt-3 text-[10px] text-brand-100">
        <span>Valid: 2025–2026</span>
        <span>Status: Active</span>
      </div>
    </motion.div>
  );
}

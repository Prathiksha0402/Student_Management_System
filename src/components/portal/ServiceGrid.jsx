import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Calendar,
  IndianRupee,
  ClipboardList,
  BookOpen,
  FileText,
  Palmtree,
  MessageSquare,
  Award,
  User,
  Bell,
  GraduationCap,
} from "lucide-react";
import { portalServices } from "../../data/camuPortalData";

const iconMap = {
  attendance: CalendarCheck,
  timetable: Calendar,
  fees: IndianRupee,
  assignments: ClipboardList,
  modules: BookOpen,
  exams: FileText,
  leave: Palmtree,
  messages: MessageSquare,
  calendar: Calendar,
  certificates: Award,
  profile: User,
  alerts: Bell,
};

export default function ServiceGrid() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
      {portalServices.map((service, i) => {
        const Icon = iconMap[service.icon] || GraduationCap;
        return (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Link
              to={service.to}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-brand-300 hover:shadow-md sm:p-4"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm ${service.color} transition group-hover:scale-105 sm:h-12 sm:w-12`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <span className="mt-2 text-center text-[10px] font-semibold leading-tight text-slate-700 sm:text-xs">
                {service.label}
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

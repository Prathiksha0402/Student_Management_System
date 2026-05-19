import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../Logo";
import {
  X,
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  BookOpen,
  UserCircle,
  Users,
  Settings,
  BarChart3,
  Shield,
  IndianRupee,
  MessageSquare,
  Award,
  Code,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navByRole = {
  super_admin: [
    { to: "/dashboard/super-admin", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/admin/students", label: "Students", icon: Users },
    { to: "/dashboard/admin/courses", label: "Courses", icon: BookOpen },
    { to: "/dashboard/admin/fees", label: "Fees", icon: IndianRupee },
    { to: "/dashboard/admin/enquiries", label: "Enquiries", icon: MessageSquare },
    { to: "/dashboard/admin/placements", label: "Placements", icon: Award },
    { to: "/dashboard/admin/reports", label: "Reports", icon: BarChart3 },
    { to: "/dashboard/admin/settings", label: "Settings", icon: Settings },
  ],
  admin: [
    { to: "/dashboard/admin", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/admin/students", label: "Admissions", icon: UserPlus },
    { to: "/dashboard/admin/courses", label: "Courses", icon: BookOpen },
    { to: "/dashboard/admin/batches", label: "Batches", icon: Users },
    { to: "/dashboard/admin/fees", label: "Fees", icon: IndianRupee },
    { to: "/dashboard/admin/attendance", label: "Attendance", icon: CalendarCheck },
    { to: "/dashboard/admin/enquiries", label: "Enquiries", icon: MessageSquare },
    { to: "/dashboard/admin/placements", label: "Placements", icon: Award },
    { to: "/dashboard/admin/certificates", label: "Certificates", icon: Shield },
  ],
  trainer: [
    { to: "/dashboard/trainer", label: "Home", icon: LayoutDashboard, end: true },
    { to: "/dashboard/trainer/attendance", label: "Attendance", icon: CalendarCheck },
    { to: "/dashboard/trainer/modules", label: "Modules", icon: BookOpen },
    { to: "/dashboard/trainer/challenges", label: "Challenges", icon: Code },
    { to: "/dashboard/trainer/tasks", label: "Submissions", icon: ClipboardList },
  ],
  student: [
    { to: "/dashboard/student", label: "Home", icon: LayoutDashboard, end: true },
    { to: "/dashboard/student/attendance", label: "Attendance", icon: CalendarCheck },
    { to: "/dashboard/student/modules", label: "Modules", icon: BookOpen },
    { to: "/dashboard/student/challenges", label: "Challenges", icon: Code },
    { to: "/dashboard/student/fees", label: "Fees", icon: IndianRupee },
    { to: "/dashboard/student/certificates", label: "Certificates", icon: Award },
    { to: "/dashboard/student/profile", label: "Profile", icon: UserCircle },
  ],
};

function NavContent({ onNavigate }) {
  const { user } = useAuth();
  if (!user) return null;
  const links = navByRole[user.role];

  return (
    <>
      <div className="mb-8 px-2">
        <Logo showText={true} imgClassName="h-10 w-auto" />
        <p className="mt-1 ml-1 text-xs capitalize text-slate-500">{user.role.replace("_", " ")} portal</p>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-100 text-brand-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <link.icon className="h-5 w-5 shrink-0" />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-72 flex-col border-r border-slate-200 bg-white/95 shadow-lg p-6 lg:flex">
        <NavContent />
      </aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-white/95 p-6 shadow-2xl lg:hidden"
            >
              <button type="button" onClick={onClose} className="mb-6 self-end rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
              <NavContent onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

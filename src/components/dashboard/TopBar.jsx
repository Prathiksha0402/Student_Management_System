import { motion } from "framer-motion";
import { Bell, LogOut, Menu, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


import Logo from "../Logo";

export default function TopBar({ onMenuClick, onLogout }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl shadow-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <Logo showText={true} imgClassName="h-9 w-auto" />
          <p className="ml-0.5 text-xs capitalize text-slate-500">{user?.role?.replace("_", " ")} portal</p>
        </div>
        {/* Mobile: show only on small screens where sidebar logo is hidden */}
        <Logo showText={true} imgClassName="h-8 w-auto sm:hidden" />
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
        <div className="relative hidden max-w-xs flex-1 md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-brand-500/50 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          className="relative rounded-xl bg-slate-100 p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-500" />
        </motion.button>

        <Link
          to={
            user?.role === "student"
              ? "/dashboard/student/profile"
              : "#"
          }
          className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-slate-900 shadow-sm sm:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white">
            {user?.name.charAt(0)}
          </span>
          <span className="text-sm font-medium text-slate-900">{user?.name}</span>
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="rounded-xl p-2.5 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          aria-label="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

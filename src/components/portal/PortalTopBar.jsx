import { Link, useNavigate } from "react-router-dom";
import { Bell, LogOut, Home } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Logo from "../Logo";

export default function PortalTopBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Logout?")) {
      logout();
      navigate("/login");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/dashboard/student" className="flex flex-col items-start gap-0">
          <Logo showText={true} imgClassName="h-8 w-auto" />
          <p className="ml-0.5 text-[10px] text-slate-500">My Portal</p>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/dashboard/student/announcements"
            className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </Link>
          <Link
            to="/dashboard/student"
            className="hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 sm:block"
          >
            <Home className="h-5 w-5" />
          </Link>
          <span className="hidden text-sm font-medium text-slate-700 md:inline">{user?.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

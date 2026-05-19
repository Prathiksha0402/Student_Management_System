import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PortalTopBar from "../components/portal/PortalTopBar";

/** MyCamu-style light portal shell for students */
export default function PortalLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <PortalTopBar />
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Outlet />
      </div>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        GRADMAZE IT Hub · Your campus, one portal · {user?.name}
      </footer>
    </div>
  );
}

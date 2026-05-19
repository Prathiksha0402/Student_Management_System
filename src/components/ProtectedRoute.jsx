import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { roleDashboardPaths } from "../types/auth";


export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-slate-900">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={roleDashboardPaths[user.role]} replace />;
  }

  return <>{children}</>;
}

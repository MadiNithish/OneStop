import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
export default function ProtectedRoute({ children, admin = false }) {
  const { isAuthenticated, isLoading, user } = useContext(AuthContext);
  if (isLoading) return <div className="grid min-h-screen place-items-center text-slate-500">Loading your One Stop workspace…</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (admin && user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}

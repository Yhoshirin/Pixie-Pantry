import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));

  if (!token || !user || user.isAdmin || user.ban === 1) {
    return <Navigate to="/" replace />;
  }

  return children;
}

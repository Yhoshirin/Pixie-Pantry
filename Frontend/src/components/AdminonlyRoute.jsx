import { Navigate } from "react-router-dom";
import AccessDenied from "../pages/AccessDenied";

export default function AdminOnlyRoute({ children }) {
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  if (!user.isAdmin) {
    return <AccessDenied />;
  }

  return children;
}

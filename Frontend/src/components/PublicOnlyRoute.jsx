import { Navigate } from "react-router-dom";
//Rutas para los que no están logeados. 
export default function PublicOnlyRoute({ children }) {
  const token = sessionStorage.getItem("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
}

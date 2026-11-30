import { Navigate, Outlet } from "react-router-dom";

function PublicRoute() {
  const token = localStorage.getItem("user");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
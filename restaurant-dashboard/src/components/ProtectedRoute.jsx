import { Navigate, Outlet } from "react-router-dom";
import { useOwner } from "../context/CurrentOwner";

function ProtectedRoute() {
  const { currentOwner, loading } = useOwner();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!currentOwner) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
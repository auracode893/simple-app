import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // not logged in
  if (!user) return <Navigate to="/login" />;

  // logged in but wrong role
  if (user.role !== role) return <Navigate to="/login" />;

  return children;
}

export default ProtectedRoute;

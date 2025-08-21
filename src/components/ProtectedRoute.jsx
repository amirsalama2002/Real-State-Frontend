import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // لو مفيش تسجيل دخول → روح على login
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

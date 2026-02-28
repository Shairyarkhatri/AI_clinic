import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  // Check if JWT token exists in localStorage
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Dashboard from "./pages/dashboard/Dashboard"; // Home page
import RegisterPatient from "./pages/patients/RegisterPatient";
import PatientList from "./pages/patients/PatientList";
import About from "./pages/reception/Appointment";

// Protected Route Wrapper
const PrivateRoute = ({ children, roles }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user)
    return <Navigate to="/login" replace />; // not logged in

  if (roles && !roles.includes(user.role))
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-500">
        <h1 className="text-3xl font-bold">Access Denied</h1>
      </div>
    );

  return children;
};

function App() {
  const location = useLocation();

  // Ye pages jin par navbar nahi chahiye
  const hideNavbarRoutes = ["/login", "/signup", "/forgot-password", "/reset-password/:token"];

  // Navbar ko hide/show karne ka logic
  const shouldShowNavbar = !hideNavbarRoutes.some((path) => {
    if (path.includes(":")) {
      // dynamic routes like /reset-password/:token
      const basePath = path.split("/:")[0];
      return location.pathname.startsWith(basePath);
    }
    return location.pathname === path;
  });

  return (
    <>
      {shouldShowNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/about" element={<About />} />

        {/* Private / Protected Routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Receptionist Routes */}
        <Route
          path="/register-patient"
          element={
            <PrivateRoute roles={["receptionist"]}>
              <RegisterPatient />
            </PrivateRoute>
          }
        />

        {/* Doctor/Admin Routes */}
        <Route
          path="/patients"
          element={
            <PrivateRoute roles={["doctor", "admin"]}>
              <PatientList />
            </PrivateRoute>
          }
        />

        {/* Fallback for unknown routes */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-500">
              <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
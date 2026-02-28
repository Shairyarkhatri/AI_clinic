import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react"; // logout icon

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Left: Logo */}
          <div className="flex items-center space-x-3">
            {/* Simple clinic SVG logo */}
            <svg className="w-8 h-8 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15 8H9L12 2Z M12 22V12H22V22H12Z M2 12H12V22H2V12Z" />
            </svg>
            <Link to="/" className="text-2xl font-bold text-gray-800 hover:text-pink-500 transition">
              AI Clinic Management
            </Link>
          </div>

          {/* Center Links (desktop) */}
          <div className="hidden md:flex flex-1 justify-center space-x-6 font-medium text-gray-700">
            <Link to="/" className="hover:text-pink-500 transition">Dashboard</Link>
            {user && (user.role === "receptionist") && (
              <Link to="/register-patient" className="hover:text-pink-500 transition">Register Patient</Link>
            )}
            {user && (user.role === "doctor" || user.role === "admin") && (
              <Link to="/patients" className="hover:text-pink-500 transition">Patient List</Link>
            )}
            <Link to="/about" className="hover:text-pink-500 transition">About</Link>
          </div>

          {/* Right: Auth buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-800 font-medium">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-3 py-1 bg-pink-500 hover:bg-pink-600 text-white rounded transition"
                >
                  <LogOut size={16} /> <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-pink-500 transition">Login</Link>
                <Link
                  to="/signup"
                  className="px-3 py-1 bg-pink-500 hover:bg-pink-600 text-white rounded transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-2 pt-2 pb-4 space-y-1">
          <Link to="/" className="block px-2 py-1 rounded hover:bg-pink-100 transition">Dashboard</Link>
          {user && user.role === "receptionist" && (
            <Link to="/register-patient" className="block px-2 py-1 rounded hover:bg-pink-100 transition">Register Patient</Link>
          )}
          {user && (user.role === "doctor" || user.role === "admin") && (
            <Link to="/patients" className="block px-2 py-1 rounded hover:bg-pink-100 transition">Patient List</Link>
          )}
          <Link to="/about" className="block px-2 py-1 rounded hover:bg-pink-100 transition">About</Link>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-1 rounded bg-pink-500 hover:bg-pink-600 text-white transition"
            >
              <LogOut size={16} /> <span className="ml-1">Logout</span>
            </button>
          ) : (
            <>
              <Link to="/login" className="block px-2 py-1 rounded hover:bg-pink-100 transition">Login</Link>
              <Link to="/signup" className="block px-2 py-1 rounded bg-pink-500 hover:bg-pink-600 text-white transition">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
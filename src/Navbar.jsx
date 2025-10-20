import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const token = localStorage.getItem("token");

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-indigo-600 text-white shadow-lg sticky top-0 z-999">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-tight">
          🏠 Real Estate
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          {!token ? (
            <>
              <li>
                <Link
                  to="/"
                  className="hover:text-gray-200 hover:scale-105 transition-all duration-200"
                >
                  Home
                </Link>
              </li>
              
              <li>
                <Link
                  to="/register"
                  className="hover:text-gray-200 hover:scale-105 transition-all duration-200"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="hover:text-gray-200 hover:scale-105 transition-all duration-200"
                >
                  Login
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="mt-2">
                <Link
                  to="/dashboard"
                  className="hover:text-gray-200   hover:scale-105  transition-all duration-200"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                  }}
                  className="cursor-pointer bg-red-500 px-4  py-2 rounded-lg hover:bg-red-600 transition-all duration-200 shadow-md"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-max-height duration-300 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="bg-indigo-700 px-6 py-4 space-y-3 rounded-b-lg">
          {!token ? (
            <>
              <li>
                <Link
                  to="/"
                  className="block hover:text-gray-200 transition-all duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="block hover:text-gray-200 transition-all duration-200"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="block hover:text-gray-200 transition-all duration-200"
                >
                  Register
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/dashboard"
                  className="block hover:text-gray-200 transition-all duration-200"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                  }}
                  className="bg-red-500 w-full px-4 py-2 rounded-lg hover:bg-red-600 transition-all duration-200 shadow-md"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

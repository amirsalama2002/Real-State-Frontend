import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
// import Properties from "./Properties";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static w-64 bg-white shadow-md p-6 transition-transform duration-300 ease-in-out z-50`}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Dashboard</h2>
        <ul className="space-y-4">
      
        
          <li>
            <button className="cursor-pointer w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200">
              🏠 Home
            </button>
          </li>
          <li>
            <button className="cursor-pointer w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200">
              📦 My Bookings
            </button>
          </li>
          <li>
            <Link
             to="/properties" 
             className="cursor-pointer w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200">
              🏢 Properties
            </Link>
          </li>
          <li>
            {/* <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 rounded-lg text-red-600 hover:bg-red-100"
            >
              🚪 Logout
            </button> */}
          </li>
        </ul>
      </aside>

      {/* Overlay للشاشة الصغيرة */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
        ></div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* زرار فتح/إغلاق الـ Sidebar للشاشة الصغيرة */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          {sidebarOpen ? "✖ Close Menu" : "☰"}
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome {user?.name} 👋
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600">
            This is your dashboard main content area. You can show stats,
            bookings, or properties here.
          </p>
        </div>
      </main>
    </div>
  );
}

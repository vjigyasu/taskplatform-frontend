import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="bg-gray-800 text-white p-4">
      
      {/* Top Row */}
      <div className="flex justify-center gap-12 text-lg font-semibold">
        <Link to="/dashboard" className="hover:text-gray-300">
          Dashboard
        </Link>

        <Link to="/tasks" className="hover:text-gray-300">
          Tasks
        </Link>
      </div>

      {/* Logout Row */}
      <div className="flex justify-center mt-4">
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
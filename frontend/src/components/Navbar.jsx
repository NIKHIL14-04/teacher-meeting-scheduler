import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="h-16 bg-white shadow flex justify-between items-center px-8">

      <h2 className="text-xl font-bold">
        Teacher Meeting Scheduler
      </h2>

      <button
        onClick={logout}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
}
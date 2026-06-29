import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <h2 className="text-2xl font-bold p-6">
        Scheduler
      </h2>

      <nav className="flex flex-col">

        <Link className="px-6 py-4 hover:bg-slate-700" to="/dashboard">
          Dashboard
        </Link>

        <Link className="px-6 py-4 hover:bg-slate-700" to="/meetings">
          Meetings
        </Link>

        <Link className="px-6 py-4 hover:bg-slate-700" to="/create-meeting">
          Create Meeting
        </Link>

        <Link className="px-6 py-4 hover:bg-slate-700" to="/availability">
          Availability
        </Link>

        <Link className="px-6 py-4 hover:bg-slate-700" to="/profile">
          Profile
        </Link>

      </nav>

    </div>
  );
}
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full">

        <Navbar />

        <div className="p-8">
          {children}
        </div>

      </div>

    </div>
  );
}
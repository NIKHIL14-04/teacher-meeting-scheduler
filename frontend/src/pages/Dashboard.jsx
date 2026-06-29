import DashboardLayout from "../layouts/DashboardLayout";
import useDashboard from "../hooks/useDashboard";

export default function Dashboard() {
  const { dashboard } = useDashboard();

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <pre className="bg-white p-6 rounded shadow">
        {JSON.stringify(dashboard, null, 2)}
      </pre>
    </DashboardLayout>
  );
}
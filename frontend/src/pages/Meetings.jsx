import DashboardLayout from "../layouts/DashboardLayout";

export default function Meetings() {
  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Meetings
      </h1>

      <table className="w-full bg-white shadow rounded-xl">

        <thead>

          <tr className="border-b">

            <th className="p-4">Teacher</th>
            <th className="p-4">Candidate</th>
            <th className="p-4">Date</th>
            <th className="p-4">Status</th>
            <th className="p-4">Action</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">

              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Edit
              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </DashboardLayout>
  );
}
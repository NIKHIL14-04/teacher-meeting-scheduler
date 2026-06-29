import DashboardLayout from "../layouts/DashboardLayout";

export default function CreateMeeting() {
  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        Create Meeting
      </h1>

      <div className="bg-white shadow rounded-xl p-8">

        <input
          className="border w-full p-3 rounded mb-4"
          placeholder="Teacher Id"
        />

        <input
          className="border w-full p-3 rounded mb-4"
          placeholder="Candidate Id"
        />

        <input
          className="border w-full p-3 rounded mb-4"
          type="datetime-local"
        />

        <button className="bg-green-600 text-white px-6 py-3 rounded">
          Create Meeting
        </button>

      </div>

    </DashboardLayout>
  );
}
import DashboardLayout from "../layouts/DashboardLayout";

export default function Profile() {
  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        My Profile
      </h1>

      <div className="bg-white shadow rounded-xl p-8">

        <p>Name : </p>

        <p>Email : </p>

        <p>Role : </p>

      </div>

    </DashboardLayout>
  );
}
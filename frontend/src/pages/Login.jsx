export default function Login() {
  const handleLogin = () => {
    window.location.href =
      "http://localhost:5000/api/auth/google?role=candidate";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-xl rounded-xl p-10 w-[400px]">

        <h1 className="text-3xl font-bold text-center">
          Teacher Meeting Scheduler
        </h1>

        <p className="text-center mt-4 text-gray-500">
          Sign in with Google
        </p>

        <button
          onClick={handleLogin}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Continue with Google
        </button>

      </div>
    </div>
  );
}
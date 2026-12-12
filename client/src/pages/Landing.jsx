import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    title: "7-day forecast",
    text: "Temperature, humidity, rain chance and wind for your exact farm location.",
  },
  {
    title: "Save good days",
    text: "Mark the best days for planting, spraying or harvesting and add your own notes.",
  },
  {
    title: "Your farm calendar",
    text: "See all your saved dates on a calendar next to today's weather.",
  },
];

export default function Landing() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-green-100">
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold text-green-700">
          🌾 Farmer Weather
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg border border-green-600 text-green-700 font-medium transition duration-200 hover:bg-green-600 hover:text-white hover:-translate-y-0.5 hover:shadow-md"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-green-600 text-white font-medium transition duration-200 hover:bg-green-800 hover:-translate-y-0.5 hover:shadow-md"
          >
            Register
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        <h1 className="text-5xl sm:text-7xl font-extrabold text-green-800">
          Farmer Weather
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-700">
          Plan your farm work around the weather. Save your farm's location,
          check the 7-day forecast, and keep a calendar of the best days for
          planting, spraying and harvesting, with notes of your own.
        </p>

        <Link
          to="/register"
          className="mt-8 px-8 py-3 rounded-lg bg-green-600 text-white text-lg font-semibold transition duration-200 hover:bg-green-800 hover:-translate-y-0.5 hover:shadow-lg"
        >
          Get started
        </Link>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl w-full">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-xl shadow p-5 text-left transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-semibold text-green-700">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.text}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import LocationForm from "../components/LocationForm";
import CurrentWeather from "../components/CurrentWeather";
import ForecastList from "../components/ForecastList";
import Calendar from "../components/Calendar";
import SavedDatesList from "../components/SavedDatesList";

const sortByDate = (list) =>
  [...list].sort((a, b) => a.date.localeCompare(b.date));

export default function Dashboard() {
  const { user, setUser, logout } = useAuth();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [savedDates, setSavedDates] = useState([]);

  const lat = user.farmLocation?.lat;
  const lon = user.farmLocation?.lon;
  const hasLocation = lat != null && lon != null;

  useEffect(() => {
    if (!hasLocation) return;

    let cancelled = false;
    setLoading(true);
    setError("");

    api
      .get("/weather")
      .then((res) => {
        if (!cancelled) setWeather(res.data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err.response?.data?.message || "Could not load weather forecast"
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lon, hasLocation]);

  useEffect(() => {
    api
      .get("/saved-dates")
      .then((res) => setSavedDates(res.data.savedDates))
      .catch(() => {});
  }, []);

  const handleLocationSaved = (farmLocation) => {
    setUser((prev) => ({ ...prev, farmLocation }));
  };

  const handleSaveDate = async (payload) => {
    const res = await api.post("/saved-dates", payload);
    setSavedDates((prev) => sortByDate([...prev, res.data.savedDate]));
  };

  const handleUpdateNote = async (id, note) => {
    const res = await api.put(`/saved-dates/${id}`, { note });
    setSavedDates((prev) =>
      prev.map((d) => (d._id === id ? res.data.savedDate : d))
    );
  };

  const handleDeleteDate = async (id) => {
    await api.delete(`/saved-dates/${id}`);
    setSavedDates((prev) => prev.filter((d) => d._id !== id));
  };

  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-green-700">
            🌾 Farmer Weather
          </h1>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm text-gray-600">
              {user.name}
            </span>
            <button
              onClick={logout}
              className="border rounded px-3 py-1 text-sm hover:bg-gray-100"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-4">
        <LocationForm onSaved={handleLocationSaved} />

        {!hasLocation && (
          <p className="text-gray-600">
            Set your farm location above to see your weather forecast.
          </p>
        )}

        {loading && <p className="text-gray-600">Loading forecast...</p>}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            {weather && hasLocation && <CurrentWeather weather={weather} />}
            <Calendar savedDates={savedDates} />
          </div>
          <SavedDatesList
            savedDates={savedDates}
            onUpdateNote={handleUpdateNote}
            onDelete={handleDeleteDate}
          />
        </div>

        {weather && hasLocation && (
          <ForecastList
            weather={weather}
            savedDates={savedDates}
            onSave={handleSaveDate}
          />
        )}
      </main>
    </div>
  );
}
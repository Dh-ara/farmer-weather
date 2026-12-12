import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import { fetchForecast } from "../weather";
import Logo from "../components/Logo";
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
  const city = user.farmLocation?.city;
  const hasLocation = lat != null && lon != null;

  useEffect(() => {
    if (!hasLocation) return;

    let cancelled = false;
    setLoading(true);
    setError("");

    fetchForecast({ lat, lon, city })
      .then((data) => {
        if (!cancelled) setWeather(data);
      })
      .catch(() => {
        if (!cancelled) {
          setError("Weather service unavailable. Please try again later.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lon, city, hasLocation]);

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
    <div className="min-h-screen bg-green-50 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Logo />
            <p className="mt-1 text-sm text-gray-600">Welcome, {user.name}</p>
          </div>
          <button
            onClick={logout}
            className="bg-white border rounded px-3 py-1 transition duration-200 hover:bg-green-600 hover:text-white"
          >
            Log out
          </button>
        </div>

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
      </div>
    </div>
  );
}
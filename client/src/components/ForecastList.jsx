import { useState } from "react";

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

function ForecastCard({ day, units, saved, onSave }) {
  const [adding, setAdding] = useState(false);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      await onSave({
        date: day.date,
        note,
        weatherSnapshot: {
          description: day.description,
          tempMax: day.tempMax,
          tempMin: day.tempMin,
          rainChance: day.rainChance,
          windSpeed: day.windSpeed,
          humidity: day.humidity,
        },
      });
      setAdding(false);
      setNote("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save date");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-xl shadow p-4 ${
        saved ? "ring-2 ring-green-500" : ""
      }`}
    >
      <p className="font-semibold text-gray-800">{formatDate(day.date)}</p>
      <p className="text-sm text-gray-600">{day.description}</p>

      <p className="mt-2 text-lg font-bold text-green-700">
        {day.tempMax}
        {units.temperature}
        <span className="text-gray-500 font-normal">
          {" "}
          / {day.tempMin}
          {units.temperature}
        </span>
      </p>

      <div className="mt-2 text-sm text-gray-600 space-y-1">
        <p>Rain chance: {day.rainChance}%</p>
        <p>Humidity: {day.humidity}%</p>
        <p>
          Wind: {day.windSpeed} {units.windSpeed}
        </p>
      </div>

      <div className="mt-3">
        {saved ? (
          <p className="text-sm font-semibold text-green-700">Saved ✓</p>
        ) : adding ? (
          <div className="space-y-2">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note (optional)"
              maxLength={500}
              rows={2}
              className="w-full border rounded p-2 text-sm"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-green-600 text-white text-sm rounded px-3 py-1 hover:bg-green-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setAdding(false);
                  setNote("");
                  setError("");
                }}
                className="text-sm border rounded px-3 py-1 hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="text-sm border border-green-600 text-green-700 rounded px-3 py-1 hover:bg-green-50"
          >
            Save date
          </button>
        )}
      </div>
    </div>
  );
}

export default function ForecastList({ weather, savedDates, onSave }) {
  const { daily, units } = weather;
  const savedSet = new Set(savedDates.map((d) => d.date));

  return (
    <div>
      <h2 className="font-semibold text-green-700 mb-2">7-day forecast</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {daily.map((day) => (
          <ForecastCard
            key={day.date}
            day={day}
            units={units}
            saved={savedSet.has(day.date)}
            onSave={onSave}
          />
        ))}
      </div>
    </div>
  );
}
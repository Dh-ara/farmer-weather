import { useState } from "react";
import api from "../api";

export default function LocationForm({ onSaved }) {
  const [city, setCity] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await api.put("/profile/location", {
        city,
        countryCode: countryCode.trim() || undefined,
      });
      onSaved(res.data.farmLocation);
      setCity("");
      setCountryCode("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save location");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-4 space-y-3"
    >
      <h2 className="font-semibold text-green-700">Farm location</h2>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</p>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="City or town (e.g. Ibadan)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 border rounded p-2"
          required
        />
        <input
          type="text"
          placeholder="Country code (optional, e.g. NG)"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          maxLength={2}
          className="sm:w-56 border rounded p-2"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-green-600 text-white rounded px-4 py-2 hover:bg-green-700 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
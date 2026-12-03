import { useState } from "react";

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function SavedItem({ item, onUpdateNote, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState(item.note);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const snap = item.weatherSnapshot || {};

  const handleSave = async () => {
    setBusy(true);
    setError("");
    try {
      await onUpdateNote(item._id, note);
      setEditing(false);
    } catch {
      setError("Could not update note");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this saved date?")) return;
    setBusy(true);
    setError("");
    try {
      await onDelete(item._id);
    } catch {
      setError("Could not delete date");
      setBusy(false);
    }
  };

  return (
    <div className="border rounded-lg p-3 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-gray-800">{formatDate(item.date)}</p>
          {snap.description && (
            <p className="text-xs text-gray-500">
              Forecast when saved: {snap.description}, {snap.tempMax}° /{" "}
              {snap.tempMin}°, rain {snap.rainChance}%
            </p>
          )}
        </div>
        <button
          onClick={handleDelete}
          disabled={busy}
          className="text-sm text-red-600 hover:underline disabled:opacity-60"
        >
          Delete
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {editing ? (
        <div className="space-y-2">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            rows={2}
            className="w-full border rounded p-2 text-sm"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={busy}
              className="bg-green-600 text-white text-sm rounded px-3 py-1 hover:bg-green-700 disabled:opacity-60"
            >
              Save note
            </button>
            <button
              onClick={() => {
                setNote(item.note);
                setEditing(false);
              }}
              className="text-sm border rounded px-3 py-1 hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm text-gray-700">
            {item.note || <span className="text-gray-400">No note</span>}
          </p>
          <button
            onClick={() => setEditing(true)}
            className="text-sm text-green-700 hover:underline shrink-0"
          >
            Edit note
          </button>
        </div>
      )}
    </div>
  );
}

export default function SavedDatesList({
  savedDates,
  onUpdateNote,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="font-semibold text-green-700 mb-3">
        Saved favorable dates
      </h2>

      {savedDates.length === 0 ? (
        <p className="text-sm text-gray-500">
          No saved dates yet. Use "Save date" on a forecast card below.
        </p>
      ) : (
        <div className="space-y-3">
          {savedDates.map((item) => (
            <SavedItem
              key={item._id}
              item={item}
              onUpdateNote={onUpdateNote}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
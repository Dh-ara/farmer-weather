import { useState } from "react";

const pad = (n) => String(n).padStart(2, "0");
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({ savedDates }) {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(
    today.getDate()
  )}`;

  const [view, setView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });

  const savedMap = {};
  savedDates.forEach((d) => {
    savedMap[d.date] = d;
  });

  const firstDay = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const shift = (delta) => {
    setView(({ year, month }) => {
      const next = new Date(year, month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString(
    "en-GB",
    { month: "long", year: "numeric" }
  );

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => shift(-1)}
          className="px-2 py-1 border rounded hover:bg-gray-100"
          aria-label="Previous month"
        >
          &lt;
        </button>
        <h2 className="font-semibold text-green-700">{monthLabel}</h2>
        <button
          onClick={() => shift(1)}
          className="px-2 py-1 border rounded hover:bg-gray-100"
          aria-label="Next month"
        >
          &gt;
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
        {weekdays.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {cells.map((day, i) => {
          if (day === null) return <div key={`blank-${i}`} />;

          const dateStr = `${view.year}-${pad(view.month + 1)}-${pad(day)}`;
          const saved = savedMap[dateStr];
          const isToday = dateStr === todayStr;

          let classes = "py-2 rounded ";
          if (saved) classes += "bg-green-600 text-white font-semibold ";
          else classes += "text-gray-700 ";
          if (isToday) classes += "ring-2 ring-green-400 ";

          return (
            <div
              key={dateStr}
              className={classes}
              title={saved ? saved.note || "Saved date" : ""}
            >
              {day}
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Green days are your saved favorable dates.
      </p>
    </div>
  );
}
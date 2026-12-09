import { weatherIcon } from "../utils/weatherIcons";

export default function CurrentWeather({ weather }) {
  const { current, location, units } = weather;

  return (
    <div className="rounded-xl shadow p-5 text-white bg-gradient-to-br from-green-600 to-emerald-500">
      <p className="text-sm opacity-90">Current weather</p>
      <p className="font-semibold">{location}</p>

      <div className="mt-3 flex items-center gap-4">
        <span className="text-6xl" aria-hidden="true">
          {weatherIcon(current.description)}
        </span>
        <div>
          <p className="text-5xl font-bold">
            {current.temperature}
            {units.temperature}
          </p>
          <p className="text-lg opacity-95">{current.description}</p>
        </div>
      </div>

      <div className="mt-4 flex gap-3 text-sm">
        <span className="bg-white/20 rounded-full px-3 py-1">
          💧 Humidity {current.humidity}%
        </span>
        <span className="bg-white/20 rounded-full px-3 py-1">
          💨 Wind {current.windSpeed} {units.windSpeed}
        </span>
      </div>
    </div>
  );
}
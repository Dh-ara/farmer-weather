export default function CurrentWeather({ weather }) {
  const { current, location, units } = weather;

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <p className="text-sm text-gray-500">Current weather</p>
      <p className="font-semibold text-gray-800">{location}</p>

      <div className="mt-3 flex flex-wrap items-end gap-6">
        <p className="text-5xl font-bold text-green-700">
          {current.temperature}
          {units.temperature}
        </p>
        <p className="text-lg text-gray-700">{current.description}</p>
      </div>

      <div className="mt-4 flex gap-6 text-sm text-gray-600">
        <p>Humidity: {current.humidity}%</p>
        <p>
          Wind: {current.windSpeed} {units.windSpeed}
        </p>
      </div>
    </div>
  );
}
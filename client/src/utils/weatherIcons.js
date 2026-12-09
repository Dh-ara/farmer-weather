export function weatherIcon(description = "") {
  const d = description.toLowerCase();
  if (d.includes("thunder")) return "⛈️";
  if (d.includes("heavy rain") || d.includes("heavy showers")) return "🌧️";
  if (d.includes("rain") || d.includes("shower") || d.includes("drizzle"))
    return "🌦️";
  if (d.includes("fog")) return "🌫️";
  if (d.includes("overcast")) return "☁️";
  if (d.includes("partly")) return "⛅";
  if (d.includes("mainly clear")) return "🌤️";
  if (d.includes("clear")) return "☀️";
  return "🌡️";
}

export function rainChanceStyle(chance) {
  if (chance >= 60) return "bg-blue-100 text-blue-800";
  if (chance >= 30) return "bg-sky-100 text-sky-700";
  return "bg-amber-100 text-amber-800";
}
// Adjust these numbers to change what counts as a favorable day
export const THRESHOLDS = {
  maxRainChance: 30, // %
  maxWindSpeed: 20, // km/h
  minTemp: 10, // °C (daily low)
  maxTemp: 35, // °C (daily high)
};

export function assessDay(day) {
  const issues = [];

  if (day.rainChance > THRESHOLDS.maxRainChance) issues.push("High rain chance");
  if (day.windSpeed > THRESHOLDS.maxWindSpeed) issues.push("Strong wind");
  if (day.tempMax > THRESHOLDS.maxTemp) issues.push("Very hot");
  if (day.tempMin < THRESHOLDS.minTemp) issues.push("Too cold");

  return { favorable: issues.length === 0, issues };
}
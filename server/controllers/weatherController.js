const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  80: "Light showers",
  81: "Showers",
  82: "Heavy showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with hail",
};

const describe = (code) => weatherCodes[code] || "Unknown";

exports.getForecast = async (req, res) => {
  try {
    const { lat, lon, city } = req.user.farmLocation || {};

    if (lat == null || lon == null) {
      return res
        .status(400)
        .json({ message: "Set your farm location first" });
    }

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&hourly=relative_humidity_2m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max` +
      `&timezone=auto&forecast_days=7`;

    const response = await fetch(url);
    if (!response.ok) {
      const body = await response.text();
      console.error(
        "Open-Meteo forecast error:",
        response.status,
        body.slice(0, 300)
      );
      return res.status(502).json({ message: "Weather service unavailable" });
    }

    const data = await response.json();

    // Average the hourly humidity values for each day
    const humidityByDay = {};
    data.hourly.time.forEach((t, i) => {
      const day = t.split("T")[0];
      if (!humidityByDay[day]) humidityByDay[day] = [];
      humidityByDay[day].push(data.hourly.relative_humidity_2m[i]);
    });

    const daily = data.daily.time.map((date, i) => {
      const values = humidityByDay[date] || [];
      const humidity = values.length
        ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
        : null;

      return {
        date,
        description: describe(data.daily.weather_code[i]),
        tempMax: data.daily.temperature_2m_max[i],
        tempMin: data.daily.temperature_2m_min[i],
        rainChance: data.daily.precipitation_probability_max[i],
        windSpeed: data.daily.wind_speed_10m_max[i],
        humidity,
      };
    });

    res.json({
      location: city,
      current: {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        windSpeed: data.current.wind_speed_10m,
        description: describe(data.current.weather_code),
      },
      daily,
      units: {
        temperature: data.current_units.temperature_2m,
        windSpeed: data.current_units.wind_speed_10m,
      },
    });
  } catch (err) {
    console.error("Forecast error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
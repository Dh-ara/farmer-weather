const User = require("../models/User");

exports.updateLocation = async (req, res) => {
  try {
    const { city, countryCode } = req.body;

    if (!city || !city.trim()) {
      return res.status(400).json({ message: "City is required" });
    }

    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city.trim()
    )}&count=1&language=en&format=json`;
    if (countryCode) url += `&countryCode=${encodeURIComponent(countryCode)}`;

    const response = await fetch(url);
    if (!response.ok) {
      return res.status(502).json({ message: "Location service unavailable" });
    }

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      return res.status(404).json({ message: "Location not found" });
    }

    const place = data.results[0];
    const label = place.admin1
      ? `${place.name}, ${place.admin1}, ${place.country}`
      : `${place.name}, ${place.country}`;

    const user = await User.findById(req.user._id);
    user.farmLocation = {
      city: label,
      lat: place.latitude,
      lon: place.longitude,
    };
    await user.save();

    res.json({ farmLocation: user.farmLocation });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
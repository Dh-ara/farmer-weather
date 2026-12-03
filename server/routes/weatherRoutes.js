const express = require("express");
const { getForecast } = require("../controllers/weatherController");
const protect = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, getForecast);

module.exports = router;
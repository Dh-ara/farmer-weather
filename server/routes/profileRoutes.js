const express = require("express");
const { updateLocation } = require("../controllers/profileController");
const protect = require("../middleware/auth");

const router = express.Router();

router.put("/location", protect, updateLocation);

module.exports = router;
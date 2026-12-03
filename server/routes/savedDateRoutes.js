const express = require("express");
const {
  createSavedDate,
  getSavedDates,
  updateNote,
  deleteSavedDate,
} = require("../controllers/savedDateController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createSavedDate);
router.get("/", getSavedDates);
router.put("/:id", updateNote);
router.delete("/:id", deleteSavedDate);

module.exports = router;
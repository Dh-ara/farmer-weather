const mongoose = require("mongoose");
const SavedDate = require("../models/SavedDate");

const isValidDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);

exports.createSavedDate = async (req, res) => {
  try {
    const { date, note, weatherSnapshot } = req.body;

    if (!date || !isValidDate(date)) {
      return res
        .status(400)
        .json({ message: "A valid date (YYYY-MM-DD) is required" });
    }

    const exists = await SavedDate.findOne({ user: req.user._id, date });
    if (exists) {
      return res.status(400).json({ message: "This date is already saved" });
    }

    const saved = await SavedDate.create({
      user: req.user._id,
      date,
      note: note || "",
      weatherSnapshot: weatherSnapshot || {},
    });

    res.status(201).json({ savedDate: saved });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getSavedDates = async (req, res) => {
  try {
    const savedDates = await SavedDate.find({ user: req.user._id }).sort({
      date: 1,
    });
    res.json({ savedDates });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const saved = await SavedDate.findOne({ _id: id, user: req.user._id });
    if (!saved) {
      return res.status(404).json({ message: "Saved date not found" });
    }

    saved.note = req.body.note || "";
    await saved.save();

    res.json({ savedDate: saved });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteSavedDate = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const deleted = await SavedDate.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Saved date not found" });
    }

    res.json({ message: "Saved date deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
const mongoose = require("mongoose");

const savedDateSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: { type: String, required: true }, // format: YYYY-MM-DD
    note: { type: String, default: "", trim: true, maxlength: 500 },
    weatherSnapshot: {
      description: { type: String, default: "" },
      tempMax: { type: Number, default: null },
      tempMin: { type: Number, default: null },
      rainChance: { type: Number, default: null },
      windSpeed: { type: Number, default: null },
      humidity: { type: Number, default: null },
    },
  },
  { timestamps: true }
);

// One saved entry per user per date
savedDateSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("SavedDate", savedDateSchema);
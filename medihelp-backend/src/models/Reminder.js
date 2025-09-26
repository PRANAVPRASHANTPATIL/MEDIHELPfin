const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
  userId: String,
  prescriptionId: String,
  message: String,
  time: String, // e.g., "09:00" -> 9 AM daily
  channel: { type: String, enum: ["push", "sms", "email"], default: "push" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Reminder", ReminderSchema);
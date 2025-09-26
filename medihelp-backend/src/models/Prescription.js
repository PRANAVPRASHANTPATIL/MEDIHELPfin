const mongoose = require("mongoose");

const PrescriptionSchema = new mongoose.Schema({
  userId: { type: String, required: true },  // from Clerk
  medicineName: String,
  dosage: String,
  frequency: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Prescription", PrescriptionSchema);
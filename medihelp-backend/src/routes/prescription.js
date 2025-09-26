const express = require("express");
const Prescription = require("../models/Prescription");
const { extractTextFromImage } = require("../services/googleVision");
const { extractPrescriptionData } = require("../services/nlpService");
const authMiddleware = require("../services/authMiddleware");

const router = express.Router();

// Upload endpoint (assume filePath given for MVP)
router.post("/upload", authMiddleware, async (req, res) => {
  try {
    const { filePath } = req.body;

    const rawText = await extractTextFromImage(filePath);
    const extracted = extractPrescriptionData(rawText);

    // Save to DB
    const saved = await Prescription.insertMany(
      extracted.map(item => ({ ...item, userId: req.userId }))
    );

    return res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error processing prescription");
  }
});
// Get all prescriptions for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    console.error("Fetch prescriptions error:", err);
    res.status(500).send("Error fetching prescriptions");
  }
});
router.post("/manual", authMiddleware, async (req, res) => {
  console.log("Clerk User ID:", req.userId); // << debug log
  console.log("Body:", req.body);

  
});
// ✅ MANUAL ENTRY ROUTE
router.post("/manual", authMiddleware, async (req, res) => {
  try {
    const { medicineName, dosage, frequency } = req.body;
    if (!medicineName || !dosage || !frequency) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newPrescription = new Prescription({
      userId: req.userId,
      medicineName,
      dosage,
      frequency,
    });

    await newPrescription.save();
    res.json(newPrescription);
  } catch (err) {
    console.error("Manual entry error:", err);
    res.status(500).send("Error saving manual prescription");
  }
});

module.exports = router;
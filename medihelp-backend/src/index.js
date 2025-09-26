require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const prescriptionRoutes = require("./routes/prescription");
const reminderRoutes = require("./routes/reminder");

// Create express app
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/prescriptions", prescriptionRoutes);
app.use("/reminders", reminderRoutes);

// Test Clerk auth route
const { requireAuth } = require("@clerk/clerk-sdk-node");
app.get("/testAuth", requireAuth(), (req, res) => {
  res.json({ message: "✅ You are authenticated!", userId: req.auth.userId });
});

app.get("/", (req, res) => {
  res.send("MediHelp Backend API is running 🩺");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 MediHelp server running on port ${PORT}`);
});
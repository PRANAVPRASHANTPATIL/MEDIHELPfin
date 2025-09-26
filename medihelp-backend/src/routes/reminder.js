const express = require("express");
const Reminder = require("../models/Reminder");
const authMiddleware = require("../services/authMiddleware");
const { sendPushNotification, sendSMS } = require("../services/notification");
const cron = require("node-cron");

const router = express.Router();

// Save reminder
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { prescriptionId, message, time, channel, phone } = req.body;

    const reminder = new Reminder({
      userId: req.userId,
      prescriptionId,
      message,
      time,
      channel,
    });
    await reminder.save();

    // Schedule job
    const [hour, minute] = time.split(":");
    cron.schedule(`${minute} ${hour} * * *`, async () => {
      if (channel === "sms") {
        await sendSMS(phone, message);
      } else {
        // For now default to push (email logic similar)
        console.log("Push reminder:", message);
      }
    });

    res.json({ success: true, reminder });
  } catch (err) {
    console.error("Reminder setup failed:", err);
    res.status(500).send("Error setting reminder");
  }
});

module.exports = router;
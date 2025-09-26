import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

export default function MyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reminderTimes, setReminderTimes] = useState({}); // store time by prescriptionId
  const { getToken } = useAuth();

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const token = await getToken();
        const res = await axios.get("http://localhost:5000/prescriptions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPrescriptions(res.data);
      } catch (err) {
        console.error("Fetch prescriptions failed:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, [getToken]);

  const handleSetReminder = async (prescriptionId, time) => {
    if (!time) {
      alert("⏰ Please select a reminder time!");
      return;
    }

    try {
      const token = await getToken();
      await axios.post(
        "http://localhost:5000/reminders",
        {
          prescriptionId,
          message: "⏰ Time to take your medicine!",
          time,
          channel: "push", // later can expand to SMS/email
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Reminder set successfully!");
    } catch (err) {
      console.error("Reminder error:", err);
      alert("❌ Failed to set reminder");
    }
  };

  if (loading) return <p style={{ fontSize: "18px" }}>Loading prescriptions... ⏳</p>;

  return (
    <div style={{ marginTop: "30px" }}>
      <h2 style={{ fontSize: "24px", color: "#333" }}>📋 My Prescriptions</h2>
      {prescriptions.length === 0 ? (
        <p style={{ fontSize: "18px" }}>No prescriptions uploaded yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {prescriptions.map((p) => (
            <li
              key={p._id}
              style={{
                margin: "15px 0",
                padding: "15px",
                background: "#f9f9f9",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "18px",
              }}
            >
              <strong>{p.medicineName}</strong> – {p.dosage} – {p.frequency}
              <br />
              <small>📅 Uploaded: {new Date(p.createdAt).toLocaleString()}</small>

              {/* Reminder UI */}
              <div style={{ marginTop: "10px" }}>
                <label style={{ fontSize: "16px", marginRight: "10px" }}>
                  Reminder Time:
                </label>
                <input
                  type="time"
                  value={reminderTimes[p._id] || ""}
                  onChange={(e) =>
                    setReminderTimes({
                      ...reminderTimes,
                      [p._id]: e.target.value,
                    })
                  }
                  style={{ fontSize: "16px", marginRight: "10px" }}
                />
                <button
                  onClick={() => handleSetReminder(p._id, reminderTimes[p._id])}
                  style={{
                    fontSize: "16px",
                    padding: "6px 14px",
                    backgroundColor: "#FF9800",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  🔔 Set Reminder
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
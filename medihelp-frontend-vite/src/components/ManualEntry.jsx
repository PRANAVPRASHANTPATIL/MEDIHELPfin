import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

export default function ManualEntry() {
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const { getToken } = useAuth();

  const handleSave = async () => {
    if (!medicineName || !dosage || !frequency) {
      alert("⚠️ All fields are required!");
      return;
    }

    try {
      const token = await getToken();
      console.log("Frontend Clerk Token:", token); // Debug log

      const res = await axios.post(
        "http://localhost:5000/prescriptions/manual",
        { medicineName, dosage, frequency },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      alert("✅ Medicine saved: " + res.data.medicineName);
      setMedicineName("");
      setDosage("");
      setFrequency("");
    } catch (err) {
      console.error(
        "Manual entry failed:",
        err.response?.data || err.message
      );
      alert(
        "❌ Failed to save medicine: " +
          (err.response?.data?.error || err.message)
      );
    }
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#E3F2FD",
      }}
    >
      <h2 style={{ color: "#1565C0" }}>✍️ Add Medicine Manually</h2>

      <input
        type="text"
        placeholder="Medicine Name"
        value={medicineName}
        onChange={(e) => setMedicineName(e.target.value)}
        style={{
          fontSize: "18px",
          margin: "10px",
          padding: "8px",
          width: "90%",
        }}
      />
      <br />

      <input
        type="text"
        placeholder="Dosage (e.g. 500mg)"
        value={dosage}
        onChange={(e) => setDosage(e.target.value)}
        style={{
          fontSize: "18px",
          margin: "10px",
          padding: "8px",
          width: "90%",
        }}
      />
      <br />

      <input
        type="text"
        placeholder="Frequency (e.g. Twice daily)"
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
        style={{
          fontSize: "18px",
          margin: "10px",
          padding: "8px",
          width: "90%",
        }}
      />
      <br />

      <button
        onClick={handleSave}
        style={{
          fontSize: "18px",
          padding: "10px 20px",
          marginTop: "15px",
          backgroundColor: "#1976D2",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        💾 Save Medicine
      </button>
    </div>
  );
}
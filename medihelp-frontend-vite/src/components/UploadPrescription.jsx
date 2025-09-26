import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

export default function UploadPrescription() {
  const [file, setFile] = useState(null);
  const [meds, setMeds] = useState([]);
  const [loading, setLoading] = useState(false);
  const { getToken } = useAuth();

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a prescription image first.");
      return;
    }
    try {
      setLoading(true);
      const token = await getToken();

      // prepare FormData for upload
      const formData = new FormData();
      formData.append("prescription", file);

      const res = await axios.post(
        "http://localhost:5000/prescriptions/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMeds(res.data);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("❌ Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      {/* File input */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ fontSize: "20px", margin: "20px" }}
      />

      {/* Upload button */}
      <div>
        <button
          onClick={handleUpload}
          style={{
            fontSize: "22px",
            padding: "10px 30px",
            marginTop: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📸 Upload Prescription
        </button>
      </div>

      {/* Loading indicator */}
      {loading && <p style={{ fontSize: "18px" }}>Scanning prescription... ⏳</p>}

      {/* Results list */}
      {meds.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2 style={{ fontSize: "24px", color: "#333" }}>💊 Detected Medicines:</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {meds.map((m, i) => (
              <li
                key={i}
                style={{
                  margin: "10px 0",
                  padding: "10px",
                  background: "#f9f9f9",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "20px",
                }}
              >
                <strong>{m.medicineName}</strong> – {m.dosage} – {m.frequency}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
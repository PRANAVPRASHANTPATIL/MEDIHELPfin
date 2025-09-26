import React, { useState } from "react";
import { SignUp, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import UploadPrescription from "./components/UploadPrescription.jsx";
import MyPrescriptions from "./components/MyPrescriptions.jsx";
import ManualEntry from "./components/ManualEntry.jsx";

function App() {
  const [view, setView] = useState("upload");

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#E3F2FD", // light blue background
        minHeight: "100vh",
        textAlign: "center",
        padding: "2rem"
      }}
    >
      <h1
        style={{
          color: "#1565C0", // deep blue
          fontSize: "40px",
          marginBottom: "30px"
        }}
      >
        MediHelp 🩺
      </h1>

      {/* When user is NOT logged in → show SignUp only */}
      <SignedOut>
        <h2 style={{ color: "#0D47A1" }}>Welcome to MediHelp</h2>
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Create your account to continue
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <SignUp routing="hash" />
        </div>
      </SignedOut>

      {/* When user IS logged in */}
      <SignedIn>
        {/* User menu top-right */}
        <div style={{ position: "absolute", top: 20, right: 20 }}>
          <UserButton />
        </div>

        {/* Navigation buttons */}
        <div style={{ marginBottom: "30px" }}>
          <button
            onClick={() => setView("upload")}
            style={{
              fontSize: "20px",
              padding: "12px 24px",
              marginRight: "15px",
              backgroundColor: view === "upload" ? "#1976D2" : "#90CAF9",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            📸 Upload Prescription
          </button>

          <button
            onClick={() => setView("history")}
            style={{
              fontSize: "20px",
              padding: "12px 24px",
              marginRight: "15px",
              backgroundColor: view === "history" ? "#1976D2" : "#90CAF9",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            📋 My Prescriptions
          </button>

          <button
            onClick={() => setView("manual")}
            style={{
              fontSize: "20px",
              padding: "12px 24px",
              backgroundColor: view === "manual" ? "#1976D2" : "#90CAF9",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            ✍️ Manual Entry
          </button>
        </div>

        {/* Content Sections */}
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          {view === "upload" && <UploadPrescription />}
          {view === "history" && <MyPrescriptions />}
          {view === "manual" && <ManualEntry />}
        </div>
      </SignedIn>
    </div>
  );
}

export default App;
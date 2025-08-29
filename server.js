const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios"); // Agar real API use karni hai
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(express.static(__dirname)); // index.html serve karega

// Dummy storage (real me database use hota hai)
let sessions = {};

// ✅ Send OTP API
app.post("/send-otp", async (req, res) => {
  const { number } = req.body;

  if (!number || !/^03\d{9}$/.test(number)) {
    return res.status(400).json({ success: false, message: "Invalid number" });
  }

  // Yahan real API call karni hoti hai Jazz/Easypaisa ke server pe
  // Abhi dummy OTP
  const otp = Math.floor(1000 + Math.random() * 9000);

  // Save session
  sessions[number] = { otp, verified: false };

  console.log(`OTP for ${number}: ${otp}`); // Debug ke liye
  res.json({ success: true, message: "OTP sent successfully" });
});

// ✅ Verify OTP API
app.post("/verify-otp", (req, res) => {
  const { number, otp } = req.body;

  if (!sessions[number]) {
    return res.status(400).json({ success: false, message: "Session not found" });
  }

  if (sessions[number].otp == otp) {
    sessions[number].verified = true;
    return res.json({ success: true, message: "OTP verified" });
  } else {
    return res.status(400).json({ success: false, message: "Wrong OTP" });
  }
});

// ✅ Example Protected Route (Offer Activate)
app.post("/activate-offer", (req, res) => {
  const { number } = req.body;

  if (sessions[number] && sessions[number].verified) {
    return res.json({ success: true, message: "Offer activated successfully" });
  } else {
    return res.status(403).json({ success: false, message: "Not verified" });
  }
});

// ✅ Cyclic Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
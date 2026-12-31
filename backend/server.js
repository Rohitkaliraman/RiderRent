
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const vehicleRoutes = require("./routes/vehicleRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("RideRent Backend is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "RideRent API is working!"
  });
});

// Vehicle Routes
app.use("/api/vehicles", vehicleRoutes);

// Booking Routes
app.use("/api/bookings", bookingRoutes);

// Server Port
const PORT = process.env.PORT || 5000;

// MongoDB Connection
const mongoURL = process.env.MONGO_URI || process.env.MONGODB_URI;

console.log("Mongo URI loaded:", Boolean(mongoURL));

if (!mongoURL) {
  console.error("ERROR: MongoDB URI is missing!");
  process.exit(1);
}

mongoose
  .connect(mongoURL)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`RideRent Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  });


const express = require("express");
const router = express.Router();

const Booking = require("../models1/Booking");

// CREATE BOOKING
router.post("/", async (req, res) => {
  try {
    const {
      name,
      vehicle,
      pickup,
      pickupDate,
      returnDate
    } = req.body;

    if (!name || !vehicle || !pickup || !pickupDate || !returnDate) {
      return res.status(400).json({
        success: false,
        message: "All booking details are required!"
      });
    }

    const booking = await Booking.create({
      name,
      vehicle,
      pickup,
      pickupDate,
      returnDate
    });

    res.status(201).json({
      success: true,
      message: "Booking successful!",
      booking
    });

  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({
      success: false,
      message: "Booking could not be saved!",
      error: error.message
    });
  }
});

// GET ALL BOOKINGS
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE BOOKING STATUS
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status!"
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found!"
      });
    }

    res.json({
      success: true,
      message: "Booking status updated successfully!",
      booking
    });

  } catch (error) {
    console.error("Status Update Error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET BOOKING BY ID
router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found!"
      });
    }

    res.json({
      success: true,
      booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

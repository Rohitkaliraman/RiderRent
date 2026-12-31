const express = require("express");
const router = express.Router();

const Vehicle = require("../models1/Vehicle");

// GET ALL VEHICLES
router.get("/", async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      vehicles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ADD NEW VEHICLE
router.post("/", async (req, res) => {
  try {
    const {
      name,
      brand,
      type,
      price,
      location,
      fuel,
      seats,
      image,
      status
    } = req.body;

    if (!name || !type || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, type and price are required!"
      });
    }

    const vehicle = await Vehicle.create({
      name,
      brand,
      type,
      price,
      location,
      fuel,
      seats,
      image,
      status
    });

    res.status(201).json({
      success: true,
      message: "Vehicle added successfully!",
      vehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE VEHICLE
router.put("/:id", async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found!"
      });
    }

    res.json({
      success: true,
      message: "Vehicle updated successfully!",
      vehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE VEHICLE
router.delete("/:id", async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found!"
      });
    }

    res.json({
      success: true,
      message: "Vehicle deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    brand: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      enum: ["car", "bike"],
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    location: {
      type: String,
      default: ""
    },
    fuel: {
      type: String,
      default: ""
    },
    seats: {
      type: Number,
      default: 2
    },
    image: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["Available", "Rented", "Maintenance"],
      default: "Available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
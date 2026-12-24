
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Vehicle API working successfully!",
    vehicles: [
      {
        id: 1,
        name: "Maruti Swift",
        type: "car",
        price: 1800
      },
      {
        id: 2,
        name: "Royal Enfield",
        type: "bike",
        price: 1200
      }
    ]
  });
});

module.exports = router;

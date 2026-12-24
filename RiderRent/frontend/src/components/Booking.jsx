
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Booking.css";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const vehicle = location.state?.vehicle || {
    id: 1,
    name: "Maruti Swift",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"
  };

  const [name, setName] = useState("");
  const [pickup, setPickup] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [loading, setLoading] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const price = Number(
    vehicle.price || vehicle.rentPerDay || 1500
  );

  const days =
    pickupDate && returnDate &&
    new Date(returnDate) > new Date(pickupDate)
      ? Math.ceil(
          (new Date(returnDate) - new Date(pickupDate)) /
          (1000 * 60 * 60 * 24)
        )
      : 0;

  const total = days * price;

  // Backend API Connection
  const handleBooking = async (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !pickup.trim() ||
      !pickupDate ||
      !returnDate
    ) {
      alert("Please fill all details!");
      return;
    }

    if (pickupDate < today) {
      alert("Pickup date cannot be in the past!");
      return;
    }

    if (returnDate <= pickupDate) {
      alert("Return date must be after pickup date!");
      return;
    }

    const bookingData = {
      name: name.trim(),
      vehicle: vehicle.name,
      pickup: pickup.trim(),
      pickupDate,
      returnDate
    };

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(bookingData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Booking failed!"
        );
      }

      const booking = {
        ...data.booking,
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        vehicleImage: vehicle.image,
        price,
        days,
        total
      };

      alert("Booking Successful!");

      navigate("/payment", {
        state: { booking }
      });

    } catch (error) {
      console.error("Booking Error:", error);

      alert(
        error.message ||
        "Backend connection failed!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-container">

        {/* Booking Form */}

        <div className="booking-left">

          <h1>Book Your Ride</h1>
          <p>Complete your booking details</p>

          <div className="booking-vehicle">

            <img
              src={vehicle.image}
              alt={vehicle.name}
            />

            <div>
              <h2>{vehicle.name}</h2>
              <h3>₹{price} / Day</h3>
            </div>

          </div>

          <form onSubmit={handleBooking}>

            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

            <label>Pickup Location</label>

            <input
              type="text"
              placeholder="Enter pickup location"
              value={pickup}
              onChange={(e) =>
                setPickup(e.target.value)
              }
              required
            />

            <label>Pickup Date</label>

            <input
              type="date"
              min={today}
              value={pickupDate}
              onChange={(e) => {
                setPickupDate(e.target.value);
                setReturnDate("");
              }}
              required
            />

            <label>Return Date</label>

            <input
              type="date"
              min={pickupDate || today}
              value={returnDate}
              onChange={(e) =>
                setReturnDate(e.target.value)
              }
              disabled={!pickupDate}
              required
            />

            <button
              type="submit"
              disabled={!days || loading}
            >
              {loading
                ? "Booking..."
                : "Continue to Payment"}
            </button>

          </form>

        </div>

        {/* Booking Summary */}

        <div className="booking-summary">

          <h2>Booking Summary</h2>

          <div className="summary-row">
            <span>Vehicle</span>
            <b>{vehicle.name}</b>
          </div>

          <div className="summary-row">
            <span>Price Per Day</span>
            <b>₹{price}</b>
          </div>

          <div className="summary-row">
            <span>Total Days</span>
            <b>{days}</b>
          </div>

          <hr />

          <div className="total-price">
            <span>Total Amount</span>

            <h2>
              ₹{total.toLocaleString("en-IN")}
            </h2>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Booking;

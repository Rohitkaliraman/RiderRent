
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  User,
  Car,
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  Clock,
  IndianRupee
} from "lucide-react";

import "./Booking.css";

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Selected vehicle
  const vehicle = location.state?.vehicle || {
    id: 1,
    name: "Maruti Swift",
    brand: "Maruti Suzuki",
    type: "car",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"
  };

  // Form states
  const [name, setName] = useState("");
  const [pickup, setPickup] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Today's date
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Price calculation
  const price = Number(vehicle.price || vehicle.rentPerDay || 1500);

  const startDate = pickupDate ? new Date(`${pickupDate}T00:00:00`) : null;
  const endDate = returnDate ? new Date(`${returnDate}T00:00:00`) : null;

  const days =
    startDate && endDate
      ? Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
      : 0;

  const total = days > 0 ? days * price : 0;

  // Submit booking
  const handleBooking = async (e) => {
    e.preventDefault();

    if (!name.trim() || !pickup.trim() || !pickupDate || !returnDate) {
      alert("Please fill all booking details!");
      return;
    }

    if (pickupDate < todayString) {
      alert("Pickup date cannot be in the past!");
      return;
    }

    if (returnDate <= pickupDate) {
      alert("Return date must be after pickup date!");
      return;
    }

    if (days <= 0) {
      alert("Please select valid booking dates!");
      return;
    }

    const bookingData = {
      name: name.trim(),
      vehicle: vehicle.name,
      vehicleId:
        vehicle._id ||
        (typeof vehicle.id === "string" ? vehicle.id : null),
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

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Booking failed!");
      }

      // Booking details for Payment page
      const booking = {
        ...data.booking,

        vehicleId: data.booking.vehicleId || bookingData.vehicleId,
        vehicleName: vehicle.name,
        vehicleImage: vehicle.image,
        vehiclePrice: price,

        price,
        days,
        total,
        pickup,
        pickupDate,
        returnDate,
        name: name.trim()
      };

      alert("Booking successful!");

      navigate("/payment", {
        state: {
          booking
        }
      });

    } catch (error) {
      console.error("Booking Error:", error);
      alert(error.message || "Booking could not be completed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="premium-booking-page">

      <div className="booking-page-header">
        <button
          type="button"
          className="booking-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div>
          <h1>Complete Your Booking</h1>
          <p>Enter your details to reserve your vehicle.</p>
        </div>
      </div>

      <div className="premium-booking-container">

        {/* Booking Form */}
        <div className="booking-form-card">

          <div className="booking-section-heading">
            <div className="booking-heading-icon">
              <Car size={22} />
            </div>

            <div>
              <h2>Booking Information</h2>
              <p>Fill in your rental details below.</p>
            </div>
          </div>

          <form
            className="premium-booking-form"
            onSubmit={handleBooking}
          >

            {/* Customer Name */}
            <div className="booking-input-group">
              <label>
                <User size={17} />
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Pickup Location */}
            <div className="booking-input-group">
              <label>
                <MapPin size={17} />
                Pickup Location
              </label>

              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                required
              />
            </div>

            {/* Dates */}
            <div className="booking-date-row">

              <div className="booking-input-group">
                <label>
                  <CalendarDays size={17} />
                  Pickup Date
                </label>

                <input
                  type="date"
                  min={todayString}
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);

                    if (returnDate && e.target.value >= returnDate) {
                      setReturnDate("");
                    }
                  }}
                  required
                />
              </div>

              <div className="booking-input-group">
                <label>
                  <CalendarDays size={17} />
                  Return Date
                </label>

                <input
                  type="date"
                  min={pickupDate || todayString}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                />
              </div>

            </div>

            {/* Duration */}
            {days > 0 && (
              <div className="booking-duration-info">
                <Clock size={18} />
                <span>
                  Rental Duration: <strong>{days} Day(s)</strong>
                </span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="booking-submit-btn"
              disabled={loading}
            >
              {loading ? (
                "Processing Booking..."
              ) : (
                <>
                  <CreditCard size={19} />
                  Continue to Payment
                </>
              )}
            </button>

          </form>
        </div>

        {/* Vehicle Summary */}
        <div className="premium-booking-summary">

          <div className="summary-heading">
            <h2>Booking Summary</h2>
            <span>Selected Vehicle</span>
          </div>

          <div className="summary-vehicle-image">
            <img
              src={
                vehicle.image ||
                "/images/vehicles/vehicle-placeholder.jpg"
              }
              alt={vehicle.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600";
              }}
            />
          </div>

          <div className="summary-vehicle-details">
            <h3>{vehicle.name}</h3>

            <p>
              {vehicle.brand || "RideRent"}{" "}
              {vehicle.type ? `• ${vehicle.type}` : ""}
            </p>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-price-row">
            <span>Price per day</span>
            <strong>₹{price.toLocaleString("en-IN")}</strong>
          </div>

          <div className="summary-price-row">
            <span>Rental Days</span>
            <strong>{days > 0 ? days : 0}</strong>
          </div>

          <div className="summary-price-row">
            <span>Pickup Location</span>
            <strong>{pickup || "Not selected"}</strong>
          </div>

          <div className="summary-price-row">
            <span>Pickup Date</span>
            <strong>{pickupDate || "Not selected"}</strong>
          </div>

          <div className="summary-price-row">
            <span>Return Date</span>
            <strong>{returnDate || "Not selected"}</strong>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total-row">
            <span>Total Amount</span>

            <strong>
              ₹{total.toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="booking-security-note">
            <ShieldCheck size={19} />
            <span>Your booking details are securely submitted.</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Booking;

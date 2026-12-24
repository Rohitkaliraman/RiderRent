import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  const [method, setMethod] = useState("UPI");
  const [upi, setUpi] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  if (!booking) {
    return (
      <div className="payment-page">
        <div className="payment-card">
          <h2>No Booking Details Found</h2>
          <button onClick={() => navigate("/vehicles")}>
            Select Vehicle
          </button>
        </div>
      </div>
    );
  }

  const handlePayment = (e) => {
    e.preventDefault();

    if (method === "UPI" && !/^[\w.-]+@[\w.-]+$/.test(upi.trim())) {
      alert("Enter a valid demo UPI ID, e.g. rohit@upi");
      return;
    }

    if (method === "Card") {
      if (
        cardNumber.replace(/\s/g, "").length !== 16 ||
        !/^\d{16}$/.test(cardNumber.replace(/\s/g, "")) ||
        !cardName.trim() ||
        !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) ||
        !/^\d{3,4}$/.test(cvv)
      ) {
        alert("Please enter valid demo card details");
        return;
      }
    }

    const id = "RR" + Date.now();

    const newBooking = {
      ...booking,
      id: booking.id,
      bookingId: id,
      paymentMethod: method === "Card" ? "Debit/Credit Card" : method,
      paymentStatus:
        method === "Cash on Pickup" ? "Pending" : "Paid",
      status: "Confirmed",
      bookedAt: new Date().toLocaleString()
    };

    const oldBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify([...oldBookings, newBooking])
    );

    setBookingId(id);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="payment-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Booking Successful!</h1>
          <p>Your RiderRent booking has been confirmed.</p>

          <h3>Booking ID: {bookingId}</h3>
          <h2>₹{booking.total.toLocaleString("en-IN")}</h2>

          <p>Payment Method: {method}</p>
          <p>
            Payment Status:{" "}
            {method === "Cash on Pickup" ? "Pending" : "Paid (Demo)"}
          </p>

          <button onClick={() => navigate("/my-bookings")}>
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-container">

        <div className="payment-form-card">
          <h1>Secure Checkout</h1>
          <p>Choose your payment method</p>

          <form onSubmit={handlePayment}>
            <div className="payment-options">

              {["UPI", "Card", "Cash on Pickup"].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={method === item ? "active" : ""}
                  onClick={() => setMethod(item)}
                >
                  {item === "UPI" && "📱 "}
                  {item === "Card" && "💳 "}
                  {item === "Cash on Pickup" && "💵 "}
                  {item}
                </button>
              ))}

            </div>

            {method === "UPI" && (
              <div className="payment-inputs">
                <label>UPI ID</label>
                <input
                  type="text"
                  placeholder="example@upi"
                  value={upi}
                  onChange={(e) => setUpi(e.target.value)}
                  required
                />
                <small>Demo UPI ID: rohit@upi</small>
              </div>
            )}

            {method === "Card" && (
              <div className="payment-inputs">
                <label>Card Number</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength="16"
                  placeholder="1234567812345678"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(e.target.value.replace(/\D/g, ""))
                  }
                  required
                />

                <label>Card Holder Name</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />

                <div className="card-row">
                  <div>
                    <label>Expiry (MM/YY)</label>
                    <input
                      type="text"
                      placeholder="12/28"
                      maxLength="5"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label>CVV</label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength="4"
                      placeholder="123"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, ""))
                      }
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {method === "Cash on Pickup" && (
              <div className="cash-message">
                Pay your booking amount when you collect your vehicle.
              </div>
            )}

            <button className="pay-button" type="submit">
              {method === "Cash on Pickup"
                ? "Confirm Booking"
                : `Pay ₹${booking.total.toLocaleString("en-IN")}`}
            </button>

            <p className="demo-note">
              Demo checkout only. No real payment is processed.
            </p>
          </form>
        </div>

        <div className="payment-summary">
          <h2>Order Summary</h2>

          <img src={booking.vehicleImage} alt={booking.vehicleName} />

          <h3>{booking.vehicleName}</h3>

          <p>Pickup: {booking.pickup}</p>
          <p>Pickup Date: {booking.pickupDate}</p>
          <p>Return Date: {booking.returnDate}</p>
          <p>Total Days: {booking.days}</p>
          <p>Price Per Day: ₹{booking.price}</p>

          <hr />

          <h2>
            Total: ₹{booking.total.toLocaleString("en-IN")}
          </h2>
        </div>

      </div>
    </div>
  );
}

export default Payment;
import React, { useState } from "react";
import { MapPin, CalendarDays, Clock, CreditCard, Trash2 } from "lucide-react";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem("bookings") || "[]")
  );

  const cancelBooking = (booking) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    const updated = bookings.map((item) =>
      (item.bookingId || item.id) ===
      (booking.bookingId || booking.id)
        ? { ...item, status: "Cancelled" }
        : item
    );

    setBookings(updated);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updated)
    );

    alert("Booking Cancelled Successfully!");
  };

  return (
    <div className="my-bookings-page">

      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Manage your vehicle bookings with RiderRent</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <h2>No Bookings Found!</h2>
          <p>You haven't booked any vehicle yet.</p>
        </div>
      ) : (
        <div className="bookings-list">

          {bookings.map((booking, index) => (
            <div
              className="booking-card"
              key={booking.bookingId || `${booking.id}-${index}`}
            >

              <div className="booking-image">
                <img
                  src={booking.vehicleImage}
                  alt={booking.vehicleName}
                />
              </div>

              <div className="booking-details">

                <div className="booking-top">
                  <div>
                    <h2>{booking.vehicleName}</h2>

                    <p className="booking-id">
                      Booking ID: {booking.bookingId || booking.id}
                    </p>
                  </div>

                  <span
                    className={`booking-status ${
                      booking.status === "Confirmed"
                        ? "confirmed"
                        : "cancelled"
                    }`}
                  >
                    {booking.status || "Confirmed"}
                  </span>
                </div>

                <div className="booking-info">

                  <p>
                    <MapPin size={17} />
                    Pickup: {booking.pickup}
                  </p>

                  <p>
                    <CalendarDays size={17} />
                    Pickup Date: {booking.pickupDate}
                  </p>

                  <p>
                    <CalendarDays size={17} />
                    Return Date: {booking.returnDate}
                  </p>

                  <p>
                    <Clock size={17} />
                    Total Days: {booking.days}
                  </p>

                  <p>
                    <CreditCard size={17} />
                    Payment: {booking.paymentMethod || "Not Available"}
                  </p>

                </div>

                <div className="booking-bottom">

                  <div>
                    <p className="payment-label">
                      Payment Status
                    </p>

                    <span
                      className={`payment-status ${
                        booking.paymentStatus === "Paid"
                          ? "paid"
                          : "pending"
                      }`}
                    >
                      {booking.paymentStatus || "Not Available"}
                    </span>
                  </div>

                  <h2>
                    ₹{Number(booking.total || 0).toLocaleString("en-IN")}
                  </h2>

                </div>

                {booking.status !== "Cancelled" && (
                  <button
                    className="cancel-booking-btn"
                    onClick={() => cancelBooking(booking)}
                  >
                    <Trash2 size={17} />
                    Cancel Booking
                  </button>
                )}

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyBookings;
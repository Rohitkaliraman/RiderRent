import React from "react";
import { useNavigate } from "react-router-dom";
import {
  CarFront,
  CalendarCheck,
  User,
  LogOut,
  Wallet,
  CheckCircle,
  XCircle,
  Heart
} from "lucide-react";
import "./Auth.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  const bookings = JSON.parse(
    localStorage.getItem("bookings") || "[]"
  );

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (b) => b.status === "Confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (b) => b.status === "Cancelled"
  ).length;

  const totalAmount = bookings
    .filter((b) => b.status === "Confirmed")
    .reduce((sum, b) => sum + Number(b.total || 0), 0);

  const logout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged out successfully");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Please Login First</h2>
          <button onClick={() => navigate("/login")}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">

        <h1>Welcome, {user.name}! 👋</h1>
        <p>Welcome to your RiderRent Dashboard.</p>

        <div className="dashboard-grid">

          {/* Explore Vehicles */}
          <div className="dashboard-item">
            <CarFront size={35} color="#2458b8" />
            <h3>Explore Vehicles</h3>
            <button onClick={() => navigate("/vehicles")}>
              View Vehicles
            </button>
          </div>

          {/* My Bookings */}
          <div className="dashboard-item">
            <CalendarCheck size={35} color="#2458b8" />
            <h3>My Bookings</h3>
            <button onClick={() => navigate("/my-bookings")}>
              View Bookings
            </button>
          </div>

          {/* My Wishlist */}
          <div className="dashboard-item">
            <Heart size={35} color="#2458b8" />
            <h3>My Wishlist</h3>
            <button onClick={() => navigate("/wishlist")}>
              View Wishlist
            </button>
          </div>

          {/* My Profile */}
          <div className="dashboard-item">
            <User size={35} color="#2458b8" />
            <h3>My Profile</h3>
            <p>{user.email}</p>
          </div>

        </div>

        <h2>Booking Overview</h2>

        <div className="dashboard-grid">

          <div className="dashboard-item">
            <CalendarCheck size={30} color="#2458b8" />
            <h3>Total Bookings</h3>
            <h2>{totalBookings}</h2>
          </div>

          <div className="dashboard-item">
            <CheckCircle size={30} color="green" />
            <h3>Confirmed</h3>
            <h2>{confirmedBookings}</h2>
          </div>

          <div className="dashboard-item">
            <XCircle size={30} color="red" />
            <h3>Cancelled</h3>
            <h2>{cancelledBookings}</h2>
          </div>

          <div className="dashboard-item">
            <Wallet size={30} color="#2458b8" />
            <h3>Booking Amount</h3>
            <h2>
              ₹{totalAmount.toLocaleString("en-IN")}
            </h2>
          </div>

        </div>

        <button
          className="logout-button"
          onClick={logout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;
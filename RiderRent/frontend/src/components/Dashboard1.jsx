
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CarFront,
  CalendarCheck,
  User,
  LogOut,
  Wallet,
  CheckCircle2,
  XCircle,
  Heart,
  Clock3,
  ArrowRight,
  MapPin,
  CalendarDays,
  LayoutDashboard,
  RefreshCw
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const loadBookings = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/bookings");

        if (!response.ok) {
          throw new Error("Could not load bookings");
        }

        const data = await response.json();
        const allBookings = Array.isArray(data)
          ? data
          : data.bookings || [];

        const userBookings = allBookings.filter((booking) => {
          const bookingEmail = String(booking.email || "").toLowerCase();
          const bookingName = String(booking.name || "").toLowerCase();

          return (
            (user.email && bookingEmail === user.email.toLowerCase()) ||
            (user.name && bookingName === user.name.toLowerCase())
          );
        });

        setBookings(userBookings);
      } catch (error) {
        const savedBookings = JSON.parse(
          localStorage.getItem("bookings") || "[]"
        );

        const userBookings = savedBookings.filter(
          (booking) =>
            booking.email === user.email ||
            booking.name === user.name
        );

        setBookings(userBookings);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [user?.email, user?.name]);

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) =>
      String(booking.status || "").toLowerCase() === "confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) =>
      String(booking.status || "").toLowerCase() === "cancelled"
  ).length;

  const totalAmount = bookings
    .filter(
      (booking) =>
        String(booking.status || "").toLowerCase() === "confirmed"
    )
    .reduce(
      (sum, booking) => sum + Number(booking.total || 0),
      0
    );

  const logout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged out successfully");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="dashboard-login-required">
        <div className="dashboard-login-card">
          <User size={42} />
          <h2>Please Login First</h2>
          <p>Login to access your RideRent dashboard.</p>
          <button onClick={() => navigate("/login")}>
            Go to Login <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="premium-dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span className="dashboard-logo-icon">
            <CarFront size={25} />
          </span>
          <span>Ride<span>Rent</span></span>
        </div>

        <div className="dashboard-sidebar-label">MENU</div>

        <button className="dashboard-nav active">
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          className="dashboard-nav"
          onClick={() => navigate("/vehicles")}
        >
          <CarFront size={19} />
          Explore Vehicles
        </button>

        <button
          className="dashboard-nav"
          onClick={() => navigate("/my-bookings")}
        >
          <CalendarCheck size={19} />
          My Bookings
        </button>

        <button
          className="dashboard-nav"
          onClick={() => navigate("/wishlist")}
        >
          <Heart size={19} />
          My Wishlist
        </button>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-user-mini">
            <div className="dashboard-avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <strong>{user.name}</strong>
              <small>Customer Account</small>
            </div>
          </div>

          <button className="dashboard-logout" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <span className="dashboard-eyebrow">CUSTOMER PANEL</span>
            <h1>Dashboard Overview</h1>
          </div>

          <button
            className="dashboard-profile"
            onClick={() => navigate("/my-bookings")}
          >
            <div className="dashboard-avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <span>{user.name}</span>
          </button>
        </header>

        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-welcome-tag">
              YOUR RIDE, YOUR JOURNEY
            </span>
            <h2>Welcome back, {user.name}! 👋</h2>
            <p>Manage your bookings and discover your next ride.</p>

            <button onClick={() => navigate("/vehicles")}>
              Explore Vehicles <ArrowRight size={18} />
            </button>
          </div>

          <div className="dashboard-welcome-art">
            <CarFront size={118} strokeWidth={1.1} />
          </div>
        </section>

        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon blue">
              <CalendarCheck size={23} />
            </div>
            <span>Total Bookings</span>
            <h3>{loading ? "..." : totalBookings}</h3>
            <small>All your bookings</small>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon green">
              <CheckCircle2 size={23} />
            </div>
            <span>Confirmed</span>
            <h3>{loading ? "..." : confirmedBookings}</h3>
            <small>Confirmed bookings</small>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon red">
              <XCircle size={23} />
            </div>
            <span>Cancelled</span>
            <h3>{loading ? "..." : cancelledBookings}</h3>
            <small>Cancelled bookings</small>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon purple">
              <Wallet size={23} />
            </div>
            <span>Confirmed Amount</span>
            <h3>₹{loading ? "..." : totalAmount.toLocaleString("en-IN")}</h3>
            <small>Confirmed booking value</small>
          </div>
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h2>Recent Bookings</h2>
                <p>Your latest vehicle booking activity</p>
              </div>

              <button onClick={() => navigate("/my-bookings")}>
                View All <ArrowRight size={16} />
              </button>
            </div>

            {loading ? (
              <div className="dashboard-empty">
                <RefreshCw size={25} className="dashboard-loading-icon" />
                <p>Loading your bookings...</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="dashboard-empty">
                <CalendarCheck size={38} />
                <h3>No bookings yet</h3>
                <p>Your vehicle bookings will appear here.</p>
                <button onClick={() => navigate("/vehicles")}>
                  Book Your First Ride
                </button>
              </div>
            ) : (
              <div className="dashboard-booking-list">
                {[...bookings].reverse().slice(0, 5).map((booking, index) => {
                  const status = booking.status || "Pending";
                  const statusClass = status.toLowerCase();

                  return (
                    <div className="dashboard-booking-row" key={booking._id || booking.id || index}>
                      <div className="dashboard-booking-icon">
                        <CarFront size={23} />
                      </div>

                      <div className="dashboard-booking-info">
                        <strong>
                          {booking.vehicleName || booking.vehicle || "Rental Vehicle"}
                        </strong>
                        <span>
                          <MapPin size={13} />
                          {booking.pickup || "Pickup location"}
                        </span>
                      </div>

                      <div className="dashboard-booking-date">
                        <CalendarDays size={15} />
                        {booking.pickupDate || "Date not available"}
                      </div>

                      <span className={`dashboard-status ${statusClass}`}>
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="dashboard-panel dashboard-quick-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h2>Quick Actions</h2>
                <p>Access your favourite sections</p>
              </div>
            </div>

            <button
              className="dashboard-action"
              onClick={() => navigate("/vehicles")}
            >
              <span className="dashboard-action-icon blue">
                <CarFront size={21} />
              </span>
              <span>
                <strong>Browse Vehicles</strong>
                <small>Find cars and bikes</small>
              </span>
              <ArrowRight size={18} />
            </button>

            <button
              className="dashboard-action"
              onClick={() => navigate("/my-bookings")}
            >
              <span className="dashboard-action-icon green">
                <CalendarCheck size={21} />
              </span>
              <span>
                <strong>My Bookings</strong>
                <small>Track your reservations</small>
              </span>
              <ArrowRight size={18} />
            </button>

            <button
              className="dashboard-action"
              onClick={() => navigate("/wishlist")}
            >
              <span className="dashboard-action-icon pink">
                <Heart size={21} />
              </span>
              <span>
                <strong>My Wishlist</strong>
                <small>View saved vehicles</small>
              </span>
              <ArrowRight size={18} />
            </button>

            <div className="dashboard-help-card">
              <Clock3 size={22} />
              <div>
                <strong>Need assistance?</strong>
                <p>Contact the RideRent support team for help with your booking.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          © {new Date().getFullYear()} RideRent. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;

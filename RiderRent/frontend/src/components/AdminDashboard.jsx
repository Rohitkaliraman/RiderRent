
import React, { useEffect, useState } from "react";
import {
  LayoutDashboard, CarFront, CalendarCheck, Users, Wallet,
  TrendingUp, Plus, Search, Bell, Settings, LogOut,
  CheckCircle, Clock, Menu, Pencil, Trash2, X
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API = "http://localhost:5000/api";

const emptyVehicle = {
  name: "",
  brand: "",
  type: "car",
  price: "",
  location: "",
  fuel: "Petrol",
  seats: 5,
  image: "",
  status: "Available"
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [vehicleSearch, setVehicleSearch] = useState("");
  const [activePage, setActivePage] = useState("Overview");
  const [loading, setLoading] = useState(true);
  const [vehicleLoading, setVehicleLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [vehicleForm, setVehicleForm] = useState(emptyVehicle);
  const [savingVehicle, setSavingVehicle] = useState(false);

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API}/bookings`);
      if (!response.ok) throw new Error("Bookings load nahi hui!");

      const data = await response.json();
      setBookings(Array.isArray(data) ? data : data.bookings || []);
    } catch (error) {
      console.error(error);
      alert("Bookings load nahi hui. Backend check karo.");
    } finally {
      setLoading(false);
    }
  };

  const fetchVehicles = async () => {
    try {
      setVehicleLoading(true);
      const response = await fetch(`${API}/vehicles`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Vehicles load nahi hue!");
      }

      setVehicles(Array.isArray(data) ? data : data.vehicles || []);
    } catch (error) {
      console.error(error);
      alert(error.message || "Vehicle loading error!");
    } finally {
      setVehicleLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    fetchVehicles();
  }, []);

  const updateBookingStatus = async (id, status) => {
    if (!id) return alert("Booking ID nahi mili!");

    try {
      setUpdatingId(id);

      const response = await fetch(`${API}/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed!");
      }

      await fetchBookings();
      alert("Booking status updated!");
    } catch (error) {
      alert(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const totalRevenue = bookings
    .filter((booking) => booking.status === "Confirmed")
    .reduce((sum, booking) => sum + Number(booking.total || 0), 0);

  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const pending = bookings.filter(
    (booking) => !booking.status || booking.status === "Pending"
  ).length;

  const filteredBookings = bookings.filter((booking) =>
    `${booking.name || ""} ${booking.vehicle || ""} ${booking.pickup || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredVehicles = vehicles.filter((vehicle) =>
    `${vehicle.name || ""} ${vehicle.brand || ""} ${vehicle.type || ""}`
      .toLowerCase()
      .includes(vehicleSearch.toLowerCase())
  );

  const openAddForm = () => {
    setEditingId(null);
    setVehicleForm(emptyVehicle);
    setShowVehicleForm(true);
  };

  const openEditForm = (vehicle) => {
    setEditingId(vehicle._id);
    setVehicleForm({
      name: vehicle.name || "",
      brand: vehicle.brand || "",
      type: vehicle.type || "car",
      price: vehicle.price ?? "",
      location: vehicle.location || "",
      fuel: vehicle.fuel || "Petrol",
      seats: vehicle.seats || 2,
      image: vehicle.image || "",
      status: vehicle.status || "Available"
    });
    setShowVehicleForm(true);
  };

  const handleVehicleChange = (event) => {
    const { name, value } = event.target;
    setVehicleForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const saveVehicle = async (event) => {
    event.preventDefault();

    if (!vehicleForm.name.trim()) {
      return alert("Vehicle name enter karo!");
    }

    if (vehicleForm.price === "" || Number(vehicleForm.price) < 0) {
      return alert("Valid vehicle price enter karo!");
    }

    const payload = {
      ...vehicleForm,
      price: Number(vehicleForm.price),
      seats: Number(vehicleForm.seats)
    };

    try {
      setSavingVehicle(true);

      const response = await fetch(
        editingId
          ? `${API}/vehicles/${editingId}`
          : `${API}/vehicles`,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Vehicle save nahi hua!");
      }

      await fetchVehicles();
      setShowVehicleForm(false);
      setVehicleForm(emptyVehicle);
      setEditingId(null);

      alert(editingId ? "Vehicle updated successfully!" : "Vehicle added successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setSavingVehicle(false);
    }
  };

  const deleteVehicle = async (id) => {
    if (!window.confirm("Kya tum ye vehicle delete karna chahte ho?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/vehicles/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Vehicle delete nahi hua!");
      }

      await fetchVehicles();
      alert("Vehicle deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const updateVehicleStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/vehicles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed!");
      }

      await fetchVehicles();
    } catch (error) {
      alert(error.message);
    }
  };

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Bookings", icon: CalendarCheck },
    { name: "Vehicles", icon: CarFront },
    { name: "Customers", icon: Users },
    { name: "Revenue", icon: Wallet }
  ];

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="admin-logo">
          <CarFront size={30} />
          <span>Ride<span>Rent</span></span>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`admin-menu-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => {
                setActivePage(item.name);
                setMenuOpen(false);
                if (item.name === "Vehicles") fetchVehicles();
              }}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="admin-sidebar-bottom">
          <button
            className="admin-menu-item"
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} /> Settings
          </button>

          <button
            className="admin-menu-item logout"
            onClick={() => navigate("/login")}
          >
            <LogOut size={19} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <button
            className="admin-mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div>
            <h2>{activePage}</h2>
            <p>Welcome back, Admin 👋</p>
          </div>

          <div className="admin-header-right">
            <button className="admin-notification">
              <Bell size={20} />
            </button>
            <div className="admin-profile">
              <div className="admin-avatar">A</div>
              <div>
                <b>Administrator</b>
                <small>Super Admin</small>
              </div>
            </div>
          </div>
        </header>

        {activePage === "Overview" && (
          <>
            <section className="admin-welcome">
              <div>
                <span>ADMIN CONTROL CENTER</span>
                <h1>Dashboard Overview</h1>
                <p>Manage your rental business from one place.</p>
              </div>
              <div className="admin-welcome-icon">
                <CarFront size={75} />
              </div>
            </section>

            <section className="admin-stats">
              <StatCard icon={<CalendarCheck />} color="blue"
                label="Total Bookings" value={loading ? "..." : bookings.length}
                note="All booking records" />

              <StatCard icon={<CheckCircle />} color="green"
                label="Confirmed Bookings" value={loading ? "..." : confirmed}
                note="Successfully confirmed" />

              <StatCard icon={<Clock />} color="orange"
                label="Pending Bookings" value={loading ? "..." : pending}
                note="Awaiting confirmation" />

              <StatCard icon={<Wallet />} color="purple"
                label="Total Revenue"
                value={`₹${totalRevenue.toLocaleString("en-IN")}`}
                note="From confirmed bookings" />
            </section>

            <section className="admin-content-card">
              <div className="admin-section-heading">
                <div>
                  <h2>Recent Bookings</h2>
                  <p>Latest customer booking activity</p>
                </div>
                <button onClick={() => setActivePage("Bookings")}>
                  View All
                </button>
              </div>

              <BookingTable
                bookings={filteredBookings.slice(0, 5)}
                loading={loading}
                updateStatus={updateBookingStatus}
                updatingId={updatingId}
              />
            </section>
          </>
        )}

        {activePage === "Bookings" && (
          <section className="admin-content-card">
            <div className="admin-section-heading">
              <div>
                <h2>Booking Management</h2>
                <p>View and manage customer reservations</p>
              </div>
              <div className="admin-search">
                <Search size={17} />
                <input
                  placeholder="Search bookings..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            <BookingTable
              bookings={filteredBookings}
              loading={loading}
              updateStatus={updateBookingStatus}
              updatingId={updatingId}
            />
          </section>
        )}

        {activePage === "Vehicles" && (
          <section className="admin-content-card">
            <div className="admin-section-heading fleet-heading">
              <div>
                <h2>Fleet Management</h2>
                <p>Add, edit and manage your cars and bikes</p>
                <p className="fleet-count">
                  Total vehicles: <b>{vehicles.length}</b>
                </p>
              </div>

              <button className="admin-primary-btn fleet-add-btn" onClick={openAddForm}>
                <Plus size={18} /> Add New Vehicle
              </button>
            </div>

            {showVehicleForm && (
              <form className="vehicle-form" onSubmit={saveVehicle}>
                <div className="vehicle-form-heading">
                  <h3>{editingId ? "Edit Vehicle" : "Add New Vehicle"}</h3>
                  <button
                    type="button"
                    className="vehicle-close-btn"
                    onClick={() => setShowVehicleForm(false)}
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="vehicle-form-grid">
                  <label>
                    Vehicle Name *
                    <input name="name" value={vehicleForm.name}
                      onChange={handleVehicleChange}
                      placeholder="Maruti Swift" required />
                  </label>

                  <label>
                    Brand
                    <input name="brand" value={vehicleForm.brand}
                      onChange={handleVehicleChange}
                      placeholder="Maruti Suzuki" />
                  </label>

                  <label>
                    Vehicle Type *
                    <select name="type" value={vehicleForm.type}
                      onChange={handleVehicleChange}>
                      <option value="car">Car</option>
                      <option value="bike">Bike</option>
                    </select>
                  </label>

                  <label>
                    Price per day (₹) *
                    <input type="number" min="0" name="price"
                      value={vehicleForm.price}
                      onChange={handleVehicleChange}
                      placeholder="1800" required />
                  </label>

                  <label>
                    Location
                    <input name="location" value={vehicleForm.location}
                      onChange={handleVehicleChange}
                      placeholder="Delhi" />
                  </label>

                  <label>
                    Fuel
                    <select name="fuel" value={vehicleForm.fuel}
                      onChange={handleVehicleChange}>
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>Electric</option>
                      <option>CNG</option>
                    </select>
                  </label>

                  <label>
                    Seats
                    <input type="number" min="1" name="seats"
                      value={vehicleForm.seats}
                      onChange={handleVehicleChange} />
                  </label>

                  <label>
                    Vehicle Status
                    <select name="status" value={vehicleForm.status}
                      onChange={handleVehicleChange}>
                      <option>Available</option>
                      <option>Rented</option>
                      <option>Maintenance</option>
                    </select>
                  </label>

                  <label className="vehicle-image-field">
                    Image URL
                    <input name="image" value={vehicleForm.image}
                      onChange={handleVehicleChange}
                      placeholder="/images/vehicles/maruti-swift.jpg" />
                  </label>
                </div>

                <div className="vehicle-form-actions">
                  <button type="button" className="vehicle-cancel-btn"
                    onClick={() => setShowVehicleForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="admin-primary-btn"
                    disabled={savingVehicle}>
                    {savingVehicle ? "Saving..." : editingId ? "Update Vehicle" : "Save Vehicle"}
                  </button>
                </div>
              </form>
            )}

            <div className="fleet-toolbar">
              <div className="admin-search">
                <Search size={17} />
                <input
                  placeholder="Search vehicles..."
                  value={vehicleSearch}
                  onChange={(event) => setVehicleSearch(event.target.value)}
                />
              </div>
            </div>

            {vehicleLoading ? (
              <p className="admin-muted">Loading vehicles...</p>
            ) : filteredVehicles.length === 0 ? (
              <div className="fleet-empty">
                <CarFront size={42} />
                <h3>No vehicles found</h3>
                <p>Add your first vehicle using the Add New Vehicle button.</p>
              </div>
            ) : (
              <div className="fleet-grid">
                {filteredVehicles.map((vehicle) => (
                  <div className="fleet-card" key={vehicle._id}>
                    <div className="fleet-image">
                      {vehicle.image ? (
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <CarFront size={48} />
                      )}
                    </div>

                    <div className="fleet-card-body">
                      <div className="fleet-card-title">
                        <div>
                          <h3>{vehicle.name}</h3>
                          <p>{vehicle.brand || vehicle.type}</p>
                        </div>
                        <span className={`fleet-type ${vehicle.type}`}>
                          {vehicle.type}
                        </span>
                      </div>

                      <h2>₹{Number(vehicle.price).toLocaleString("en-IN")}
                        <small> / day</small>
                      </h2>

                      <p className="fleet-details">
                        {vehicle.location || "Location not set"} · {vehicle.fuel || "Fuel not set"} · {vehicle.seats || 2} seats
                      </p>

                      <label className="fleet-status-label">
                        Vehicle Status
                        <select
                          value={vehicle.status || "Available"}
                          onChange={(event) =>
                            updateVehicleStatus(vehicle._id, event.target.value)
                          }
                        >
                          <option>Available</option>
                          <option>Rented</option>
                          <option>Maintenance</option>
                        </select>
                      </label>

                      <div className="fleet-actions">
                        <button onClick={() => openEditForm(vehicle)}>
                          <Pencil size={15} /> Edit
                        </button>
                        <button className="fleet-delete-btn"
                          onClick={() => deleteVehicle(vehicle._id)}>
                          <Trash2 size={15} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === "Customers" && (
          <section className="admin-content-card">
            <h2>Customer Management</h2>
            <p className="admin-muted">
              Total customers with bookings:{" "}
              {new Set(bookings.map((booking) => booking.name).filter(Boolean)).size}
            </p>

            <div className="admin-customer-list">
              {[...new Set(bookings.map((booking) => booking.name).filter(Boolean))]
                .map((name) => (
                  <div className="admin-customer-row" key={name}>
                    <div className="admin-avatar">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <b>{name}</b>
                  </div>
                ))}
            </div>
          </section>
        )}

        {activePage === "Revenue" && (
          <section className="admin-content-card">
            <div className="admin-section-heading">
              <div>
                <h2>Revenue Analytics</h2>
                <p>Confirmed booking revenue</p>
              </div>
              <TrendingUp size={28} color="#16a36a" />
            </div>

            <h1 className="admin-revenue-total">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </h1>
            <p className="admin-muted">
              Revenue is calculated from confirmed bookings that contain a total amount.
            </p>
          </section>
        )}

        {activePage === "Settings" && (
          <section className="admin-content-card">
            <h2>Admin Settings</h2>
            <p className="admin-muted">RideRent administrator control panel.</p>
            <button className="admin-primary-btn"
              onClick={() => setActivePage("Overview")}>
              Back to Overview
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

function StatCard({ icon, color, label, value, note }) {
  return (
    <div className="admin-stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <p>{label}</p>
      <h2>{value}</h2>
      <small>{note}</small>
    </div>
  );
}

function BookingTable({ bookings, loading, updateStatus, updatingId }) {
  if (loading) return <p className="admin-muted">Loading bookings...</p>;

  if (!bookings.length) {
    return <p className="admin-muted">No bookings found.</p>;
  }

  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Vehicle</th>
            <th>Pickup</th>
            <th>Dates</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => {
            const id = booking._id || booking.id;
            const status = booking.status || "Pending";

            return (
              <tr key={id}>
                <td><b>{booking.name || "Customer"}</b></td>
                <td>{booking.vehicle || "Vehicle"}</td>
                <td>{booking.pickup || "-"}</td>
                <td>
                  {booking.pickupDate
                    ? new Date(booking.pickupDate).toLocaleDateString("en-IN")
                    : "-"}
                  <br />
                  <small>
                    to {booking.returnDate
                      ? new Date(booking.returnDate).toLocaleDateString("en-IN")
                      : "-"}
                  </small>
                </td>
                <td>
                  <span className={`admin-status ${status.toLowerCase()}`}>
                    {status}
                  </span>
                </td>
                <td>
                  <select
                    value={status}
                    disabled={updatingId === id}
                    onChange={(event) => updateStatus(id, event.target.value)}
                  >
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Cancelled</option>
                  </select>
                  {updatingId === id && <small> Updating...</small>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;

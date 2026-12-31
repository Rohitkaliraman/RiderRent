
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import VehicleListing from "./components/VehicleListing";
import VehicleDetail from "./components/VehicleDetail";
import Booking from "./components/Booking";
import MyBookings from "./components/MyBookings";
import Payment from "./components/Payment";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import Wishlist from "./components/Wishlist";

import "./App.css";
import "./components/Booking.css";
import "./components/MyBookings.css";
import "./components/AdminDashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/vehicles" element={<VehicleListing initialType="all" />} />
        <Route path="/cars" element={<VehicleListing initialType="car" />} />
        <Route path="/bikes" element={<VehicleListing initialType="bike" />} />

        <Route path="/vehicle-detail" element={<VehicleDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

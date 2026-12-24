import { BrowserRouter, Routes, Route, Router } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import VehicleListing from "./components/VehicleListing";
import VehicleDetail from "./components/VehicleDetail";
import Booking from "./components/Booking";
import MyBookings from "./components/MyBookings";
import Payment from "./components/Payment";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard1";
import Wishlist from "./components/Wishlist";

import "./App.css";
import "./components/Booking.css";
import"./components/MyBookings.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/vehicles"
          element={<VehicleListing initialType="all" />}
        />

        <Route
          path="/cars"
          element={<VehicleListing initialType="car" />}
        />

        <Route
          path="/bikes"
          element={<VehicleListing initialType="bike" />}
        />

        <Route
          path="/vehicle-detail"
          element={<VehicleDetail />}
        />

        <Route
          path="/booking"
          element={<Booking />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />

        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
       <Route path="/Wishlist" element={<Wishlist/>}/>
      </Routes>
        
    </BrowserRouter>
  );
}

export default App;
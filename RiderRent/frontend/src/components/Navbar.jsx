import React, { useState, useEffect } from "react";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  CarFront,
  Menu,
  UserRound,
  LogOut,
  X,
  LayoutDashboard,
  ClipboardList
} from "lucide-react";

function Navbar() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("currentUser") || "null")
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setUser(
      JSON.parse(localStorage.getItem("currentUser") || "null")
    );
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    setMenuOpen(false);
    alert("Logout Successful!");
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        <CarFront size={30} />
        RiderRent
      </Link>

      <button
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/cars" onClick={closeMenu}>Cars</NavLink>
        <NavLink to="/bikes" onClick={closeMenu}>Bikes</NavLink>
        <NavLink to="/vehicles" onClick={closeMenu}>All Vehicles</NavLink>
        <NavLink to="/my-bookings" onClick={closeMenu}>
          My Bookings
        </NavLink>

        {user && (
          <NavLink to="/dashboard" onClick={closeMenu}>
            Dashboard
          </NavLink>
        )}
      </div>

      <div className={`nav-actions ${menuOpen ? "active" : ""}`}>

        {user ? (
          <>
            <span className="nav-user">
              <UserRound size={18} />
              {user.name}
            </span>

            <Link
              to="/dashboard"
              className="login-btn"
              onClick={closeMenu}
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <button
              className="signup-btn"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="login-btn"
              onClick={closeMenu}
            >
              <UserRound size={17} />
              Login
            </Link>

            <Link
              to="/register"
              className="signup-btn"
              onClick={closeMenu}
            >
              Sign Up
            </Link>
            <Link to="/Wishlist">Wishlist</Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
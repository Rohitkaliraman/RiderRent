
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Fuel,
  Users,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
  Gauge,
  CarFront
} from "lucide-react";
import "./VehicleDetail.css";

function VehicleDetail() {
  const location = useLocation();
  const navigate = useNavigate();

  const vehicle = location.state?.vehicle;

  if (!vehicle) {
    return (
      <div className="detail-not-found">
        <CarFront size={55} />
        <h2>Vehicle Not Found</h2>
        <p>Please select a vehicle to see its details.</p>
        <button onClick={() => navigate("/vehicles")}>
          Explore Vehicles
        </button>
      </div>
    );
  }

  const features = [
    { icon: Fuel, label: "Fuel Type", value: vehicle.fuel },
    { icon: Users, label: "Seating Capacity", value: `${vehicle.seats} Persons` },
    { icon: MapPin, label: "Location", value: vehicle.location },
    { icon: Gauge, label: "Vehicle Category", value: vehicle.type.toUpperCase() }
  ];

  const bookNow = () => {
    navigate("/booking", {
      state: { vehicle }
    });
  };

  return (
    <main className="premium-detail-page">

      {/* Top Navigation */}
      <div className="detail-topbar">
        <button
          className="detail-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back to Vehicles
        </button>

        <span className="detail-breadcrumb">
          Home / Vehicles / {vehicle.name}
        </span>
      </div>

      {/* Main Details */}
      <section className="detail-main-container">

        <div className="detail-gallery">

          <div className="detail-main-image">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "/images/vehicles/vehicle-placeholder.jpg";
              }}
            />

            <span className="detail-image-badge">
              <ShieldCheck size={15} />
              Premium Collection
            </span>
          </div>

          <div className="detail-image-caption">
            <div>
              <span>YOUR NEXT JOURNEY STARTS HERE</span>
              <h3>{vehicle.name}</h3>
            </div>
            <div className="detail-brand-logo">
              {vehicle.brand}
            </div>
          </div>

        </div>

        {/* Vehicle Information */}
        <div className="detail-information">

          <span className="detail-category">
            {vehicle.type} rental
          </span>

          <h1>{vehicle.name}</h1>

          <p className="detail-brand-name">
            Manufactured by {vehicle.brand}
          </p>

          <div className="detail-price-box">
            <div>
              <small>Starting from</small>
              <h2>
                ₹{vehicle.price.toLocaleString("en-IN")}
                <span> / day</span>
              </h2>
            </div>

            <span className="detail-price-label">
              Daily Rent
            </span>
          </div>

          <div className="detail-divider" />

          <h3 className="detail-section-heading">
            Vehicle Specifications
          </h3>

          <div className="detail-spec-grid">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="detail-spec-card" key={index}>
                  <div className="detail-spec-icon">
                    <Icon size={21} />
                  </div>

                  <div>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="detail-availability">
            <CheckCircle2 size={19} />
            <div>
              <strong>Ready for your journey</strong>
              <p>Check your rental dates during booking.</p>
            </div>
          </div>

          <button
            className="detail-book-button"
            onClick={bookNow}
          >
            <CalendarDays size={19} />
            Book This Vehicle
            <ArrowRight size={19} />
          </button>

          <p className="detail-book-note">
            <ShieldCheck size={15} />
            Secure booking experience
          </p>

        </div>
      </section>

      {/* Bottom Information */}
      <section className="detail-benefits-section">

        <div className="detail-benefit">
          <ShieldCheck size={25} />
          <div>
            <h4>Trusted Vehicles</h4>
            <p>Explore our vehicle collection.</p>
          </div>
        </div>

        <div className="detail-benefit">
          <CalendarDays size={25} />
          <div>
            <h4>Easy Booking</h4>
            <p>Choose your dates and book online.</p>
          </div>
        </div>

        <div className="detail-benefit">
          <CheckCircle2 size={25} />
          <div>
            <h4>Simple Experience</h4>
            <p>Find the right ride for your trip.</p>
          </div>
        </div>

      </section>

    </main>
  );
}

export default VehicleDetail;

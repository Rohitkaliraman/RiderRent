import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Fuel, Users } from "lucide-react";
import "./VehicleDetail.css";

function VehicleDetail() {
  const location = useLocation();
  const navigate = useNavigate();

  const vehicle = location.state?.vehicle;

  if (!vehicle) {
    return (
      <div className="vehicle-detail-page">
        <h2>Vehicle Not Found</h2>
        <button onClick={() => navigate("/vehicles")}>
          Back to Vehicles
        </button>
      </div>
    );
  }

  return (
    <div className="vehicle-detail-page">

      <button className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="detail-container">

        <div className="detail-image">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/700x400?text=Vehicle";
            }}
          />
        </div>

        <div className="detail-info">

          <span className="detail-tag">
            {vehicle.type.toUpperCase()}
          </span>

          <h1>{vehicle.name}</h1>

          <h2>₹{vehicle.price} / Day</h2>

          <p><b>Brand:</b> {vehicle.brand}</p>

          <p><MapPin size={19} /> {vehicle.location}</p>

          <p><Fuel size={19} /> {vehicle.fuel}</p>

          <p><Users size={19} /> {vehicle.seats} Seats</p>

          <button
            className="detail-book-button"
            onClick={() =>
              navigate("/booking", {
                state: { vehicle }
              })
            }
          >
            Book Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default VehicleDetail;
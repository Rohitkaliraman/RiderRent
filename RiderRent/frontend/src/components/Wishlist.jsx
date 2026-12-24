import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, MapPin, Fuel, Users } from "lucide-react";
import "./Wishlist.css";

function Wishlist() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );

  const removeFavorite = (id) => {
    const updated = favorites.filter((v) => v.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="wishlist-container">
      <h1>❤️ My Wishlist</h1>
      <p>Your favourite cars and bikes</p>

      {favorites.length === 0 ? (
        <h3 className="empty-wishlist">
          No Favourite Vehicles Yet!
        </h3>
      ) : (
        <div className="wishlist-grid">
          {favorites.map((vehicle) => (
            <div className="wishlist-card" key={vehicle.id}>
              <img src={vehicle.image} alt={vehicle.name} />

              <button
                className="wishlist-remove"
                onClick={() => removeFavorite(vehicle.id)}
              >
                <Heart fill="red" color="red" size={22} />
              </button>

              <div className="wishlist-info">
                <h3>{vehicle.name}</h3>

                <h4>₹{vehicle.price} / day</h4>

                <p><MapPin size={16} /> {vehicle.location}</p>
                <p><Fuel size={16} /> {vehicle.fuel}</p>
                <p><Users size={16} /> {vehicle.seats} Seats</p>

                <button
                  className="wishlist-details-btn"
                  onClick={() =>
                    navigate("/vehicle-details", {
                      state: { vehicle }
                    })
                  }
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
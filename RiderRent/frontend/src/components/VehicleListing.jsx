import React, { useState } from "react";
import { Search, MapPin, Fuel, Users, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const vehicles = [
  { id: 1, name: "Maruti Alto K10", brand: "Maruti Suzuki", type: "car", price: 1200, location: "Delhi", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1762332968954-a74836324d61?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 2, name: "Maruti Swift", brand: "Maruti Suzuki", type: "car", price: 1800, location: "Noida", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1663852408695-f57f4d75a536?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 3, name: "Mahindra Scorpio N", brand: "Mahindra", type: "car", price: 4500, location: "Delhi", fuel: "Diesel", seats: 7, image: "https://images.unsplash.com/photo-1652709830696-1e88c2d9247b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 4, name: "Mahindra Bolero", brand: "Mahindra", type: "car", price: 2500, location: "Greater Noida", fuel: "Diesel", seats: 7, image: "https://images.unsplash.com/photo-1774012850278-1d7e45d2dfca?q=80&w=889&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 5, name: "Hyundai Venue", brand: "Hyundai", type: "car", price: 2800, location: "Delhi", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1665564590983-5a7bd52cfe42?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 6, name: "Hyundai Creta", brand: "Hyundai", type: "car", price: 3500, location: "Noida", fuel: "Diesel", seats: 5, image: "https://images.unsplash.com/photo-1653407978873-f7bd5d3a3f8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 7, name: "Maruti Brezza", brand: "Maruti Suzuki", type: "car", price: 2600, location: "Ghaziabad", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1642345830428-612be5186aba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 8, name: "Maruti Dzire", brand: "Maruti Suzuki", type: "car", price: 2000, location: "Delhi", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1646119197795-c0f7ba0e34c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 9, name: "Maruti Baleno", brand: "Maruti Suzuki", type: "car", price: 2200, location: "Noida", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700" },
  { id: 10, name: "Mahindra Thar", brand: "Mahindra", type: "car", price: 5000, location: "Delhi", fuel: "Diesel", seats: 4, image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 11, name: "Maruti Ertiga", brand: "Maruti Suzuki", type: "car", price: 3200, location: "Greater Noida", fuel: "Petrol", seats: 7, image: "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=700" },
  { id: 12, name: "Tata Nexon", brand: "Tata", type: "car", price: 3000, location: "Ghaziabad", fuel: "Petrol", seats: 5, image: "https://images.unsplash.com/photo-1629367121610-34e15c4c1f25?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },

  { id: 13, name: "Hero Splendor Plus", brand: "Hero", type: "bike", price: 500, location: "Delhi", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700" },
  { id: 14, name: "Hero HF Deluxe", brand: "Hero", type: "bike", price: 450, location: "Noida", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=700" },
  { id: 15, name: "Bajaj Pulsar 150", brand: "Bajaj", type: "bike", price: 700, location: "Delhi", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1697683051573-4caf54c84246?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 16, name: "Bajaj Pulsar NS200", brand: "Bajaj", type: "bike", price: 1000, location: "Noida", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1629616092586-636e3010398a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 17, name: "TVS Apache RTR 160", brand: "TVS", type: "bike", price: 800, location: "Ghaziabad", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=700" },
  { id: 18, name: "Royal Enfield Classic 350", brand: "Royal Enfield", type: "bike", price: 1500, location: "Delhi", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700" },
  { id: 19, name: "Royal Enfield Bullet 350", brand: "Royal Enfield", type: "bike", price: 1400, location: "Noida", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1619671391704-b12cf9b5f1aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 20, name: "Royal Enfield Hunter 350", brand: "Royal Enfield", type: "bike", price: 1300, location: "Greater Noida", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1705500910808-51e8d61eeaad?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 21, name: "Honda Shine", brand: "Honda", type: "bike", price: 600, location: "Ghaziabad", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1611916906759-4888e63eb5fd?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?w=700" },
  { id: 22, name: "KTM Duke 200", brand: "KTM", type: "bike", price: 1600, location: "Delhi", fuel: "Petrol", seats: 2, image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=700" }
];

function VehicleListing({ initialType = "all" }) {
  const navigate = useNavigate();

  const [category, setCategory] = useState(initialType);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(6000);
  const [sort, setSort] = useState("default");

  const filtered = vehicles
    .filter((v) =>
      (category === "all" || v.type === category) &&
      (v.name.toLowerCase().includes(search.toLowerCase()) ||
       v.brand.toLowerCase().includes(search.toLowerCase())) &&
      v.price <= maxPrice
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  const bookVehicle = (vehicle) => {
    navigate("/booking", { state: { vehicle } });
  };

  const viewDetails = (vehicle) => {
    navigate("/vehicle-detail", { state: { vehicle } });
  };

  // Add vehicle to Wishlist
  const addToWishlist = (vehicle) => {
    const favorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const alreadyAdded = favorites.some(
      (item) => item.id === vehicle.id
    );

    if (alreadyAdded) {
      alert("Already added to Wishlist ❤️");
      return;
    }

    const updatedFavorites = [...favorites, vehicle];

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );

    alert("Added to Wishlist ❤️");
  };

  return (
    <div className="vehicle-page">

      <header className="vehicle-heading">
        <span>RIDErENT VEHICLE RENTAL</span>
        <h1>Find Your Perfect Ride</h1>
        <p>Choose your favourite Indian car or bike.</p>
      </header>

      <div className="vehicle-search">
        <Search size={22} />
        <input
          placeholder="Search Alto, Swift, Scorpio, Splendor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="vehicle-categories">
        <button
          className={category === "all" ? "active" : ""}
          onClick={() => setCategory("all")}
        >
          All Vehicles (22)
        </button>

        <button
          className={category === "car" ? "active" : ""}
          onClick={() => setCategory("car")}
        >
          🚗 Cars (12)
        </button>

        <button
          className={category === "bike" ? "active" : ""}
          onClick={() => setCategory("bike")}
        >
          🏍️ Bikes (10)
        </button>
      </div>

      <div className="vehicle-filters">
        <label>Maximum Rent: ₹{maxPrice}/day</label>

        <input
          type="range"
          min="400"
          max="6000"
          step="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price Low to High</option>
          <option value="high">Price High to Low</option>
        </select>
      </div>

      <div className="vehicle-results">
        <h2>Available Vehicles ({filtered.length})</h2>
      </div>

      <div className="vehicle-grid">
        {filtered.map((v) => (
          <div className="vehicle-card" key={v.id}>

            <div className="vehicle-image">
              <img
                src={v.image}
                alt={v.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/600x350?text=Vehicle+Image";
                }}
              />

              <span className="vehicle-tag">
                {v.type === "car" ? "CAR" : "BIKE"}
              </span>

              {/* Favourite Button */}
              <button
                type="button"
                className="favorite-btn"
                onClick={() => addToWishlist(v)}
                aria-label="Add to Wishlist"
              >
                <Heart size={20} />
              </button>
            </div>

            <div className="vehicle-info">
              <h3>{v.name}</h3>
              <p className="vehicle-brand">{v.brand}</p>

              <p className="vehicle-location">
                <MapPin size={16} /> {v.location}
              </p>

              <div className="vehicle-details">
                <span><Users size={16} /> {v.seats} Seats</span>
                <span><Fuel size={16} /> {v.fuel}</span>
              </div>

              <div className="vehicle-bottom">
                <div className="vehicle-price">
                  <h2>₹{v.price}</h2>
                  <small>/ day</small>
                </div>

                <div className="vehicle-actions">
                  <button
                    type="button"
                    onClick={() => bookVehicle(v)}
                  >
                    Book Now
                  </button>

                  <button
                    type="button"
                    onClick={() => viewDetails(v)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="no-vehicles">
          <h2>No Vehicles Found</h2>

          <button
            onClick={() => {
              setSearch("");
              setMaxPrice(6000);
              setCategory(initialType);
              setSort("default");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}

export default VehicleListing;
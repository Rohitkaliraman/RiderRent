
import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Fuel,
  Users,
  Heart,
  ArrowRight,
  SlidersHorizontal,
  ArrowUpDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./VehicleListing.css";

// OLD 22 VEHICLES
const vehicles = [
  {
    id: 1, name: "Maruti Alto K10", brand: "Maruti Suzuki",
    type: "car", price: 1200, location: "Delhi",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/alto-k10.jpg"
  },
  {
    id: 2, name: "Maruti Swift", brand: "Maruti Suzuki",
    type: "car", price: 1800, location: "Noida",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/maruti-swift.jpg"
  },
  {
    id: 3, name: "Mahindra Scorpio N", brand: "Mahindra",
    type: "car", price: 4500, location: "Delhi",
    fuel: "Diesel", seats: 7, image: "/images/vehicles/scorpio-n.jpg"
  },
  {
    id: 4, name: "Mahindra Bolero", brand: "Mahindra",
    type: "car", price: 2500, location: "Greater Noida",
    fuel: "Diesel", seats: 7, image: "/images/vehicles/mahindra-bolero.jpg"
  },
  {
    id: 5, name: "Hyundai Venue", brand: "Hyundai",
    type: "car", price: 2800, location: "Delhi",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/hyundai-venue.jpg"
  },
  {
    id: 6, name: "Hyundai Creta", brand: "Hyundai",
    type: "car", price: 3500, location: "Noida",
    fuel: "Diesel", seats: 5, image: "/images/vehicles/hyundai-creta.jpg"
  },
  {
    id: 7, name: "Maruti Brezza", brand: "Maruti Suzuki",
    type: "car", price: 2600, location: "Ghaziabad",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/maruti-brezza.jpg"
  },
  {
    id: 8, name: "Maruti Dzire", brand: "Maruti Suzuki",
    type: "car", price: 2000, location: "Delhi",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/maruti-dzire.jpg"
  },
  {
    id: 9, name: "Maruti Baleno", brand: "Maruti Suzuki",
    type: "car", price: 2200, location: "Noida",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/maruti-baleno.jpg"
  },
  {
    id: 10, name: "Mahindra Thar", brand: "Mahindra",
    type: "car", price: 5000, location: "Delhi",
    fuel: "Diesel", seats: 4, image: "/images/vehicles/Mahindra-Thar.jpg"
  },
  {
    id: 11, name: "Maruti Ertiga", brand: "Maruti Suzuki",
    type: "car", price: 3200, location: "Greater Noida",
    fuel: "Petrol", seats: 7, image: "/images/vehicles/maruti-ertiga.jpg"
  },
  {
    id: 12, name: "Tata Nexon", brand: "Tata",
    type: "car", price: 3000, location: "Ghaziabad",
    fuel: "Petrol", seats: 5, image: "/images/vehicles/tata-nexon.jpg"
  },
  {
    id: 13, name: "Hero Splendor Plus", brand: "Hero",
    type: "bike", price: 500, location: "Delhi",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/hero-splendor-plus.jpg"
  },
  {
    id: 14, name: "Hero HF Deluxe", brand: "Hero",
    type: "bike", price: 450, location: "Noida",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/hero-hf-deluxe.jpg"
  },
  {
    id: 15, name: "Bajaj Pulsar 150", brand: "Bajaj",
    type: "bike", price: 700, location: "Delhi",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/bajaj-pulsar-150.jpg"
  },
  {
    id: 16, name: "Bajaj Pulsar NS200", brand: "Bajaj",
    type: "bike", price: 1000, location: "Noida",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/bajaj-ns200.jpg"
  },
  {
    id: 17, name: "TVS Apache RTR 160", brand: "TVS",
    type: "bike", price: 800, location: "Ghaziabad",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/tvs-apache-160.jpg"
  },
  {
    id: 18, name: "Royal Enfield Classic 350", brand: "Royal Enfield",
    type: "bike", price: 1500, location: "Delhi",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/classic-350.jpg"
  },
  {
    id: 19, name: "Royal Enfield Bullet 350", brand: "Royal Enfield",
    type: "bike", price: 1400, location: "Noida",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/bullet-350.jpg"
  },
  {
    id: 20, name: "Royal Enfield Hunter 350", brand: "Royal Enfield",
    type: "bike", price: 1300, location: "Greater Noida",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/hunter-350.jpg"
  },
  {
    id: 21, name: "Honda Shine", brand: "Honda",
    type: "bike", price: 600, location: "Ghaziabad",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/honda-shine.jpg"
  },
  {
    id: 22, name: "KTM Duke 200", brand: "KTM",
    type: "bike", price: 1600, location: "Delhi",
    fuel: "Petrol", seats: 2, image: "/images/vehicles/ktm-duke-200.jpg"
  }
];

function VehicleListing({ initialType = "all" }) {
  const navigate = useNavigate();

  const [category, setCategory] = useState(initialType);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(6000);
  const [sort, setSort] = useState("default");

  // ADMIN VEHICLES FROM MONGODB
  const [adminVehicles, setAdminVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminVehicles = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/vehicles"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch vehicles");
        }

        const data = await response.json();

        if (data.success && Array.isArray(data.vehicles)) {
          const formattedVehicles = data.vehicles
            .filter(
              (v) =>
                v.status !== "Rented" &&
                v.status !== "Maintenance"
            )
            .map((v) => ({
              ...v,
              id: v._id,
              type: v.type?.toLowerCase(),
              price: Number(v.price),
              brand: v.brand || "Other",
              location: v.location || "Not specified",
              fuel: v.fuel || "Not specified",
              seats: Number(v.seats) || 2,
              image:
                v.image ||
                "/images/vehicles/vehicle-placeholder.jpg"
            }));

          setAdminVehicles(formattedVehicles);
        }
      } catch (error) {
        console.error("Vehicle API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminVehicles();
  }, []);

  // OLD + ADMIN VEHICLES
  const allVehicles = [...vehicles, ...adminVehicles];

  // WISHLIST
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  // FILTER AND SORT
  const filteredVehicles = allVehicles
    .filter((vehicle) => {
      const matchesCategory =
        category === "all" || vehicle.type === category;

      const matchesSearch =
        vehicle.name?.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.brand?.toLowerCase().includes(search.toLowerCase());

      const matchesPrice = vehicle.price <= maxPrice;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice
      );
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  // WISHLIST FUNCTION
  const toggleWishlist = (vehicle) => {
    const exists = favorites.some(
      (item) => item.id === vehicle.id
    );

    const updated = exists
      ? favorites.filter((item) => item.id !== vehicle.id)
      : [...favorites, vehicle];

    setFavorites(updated);
    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setCategory(initialType);
    setMaxPrice(6000);
    setSort("default");
  };

  return (
    <main className="vehicle-page">

      {/* HERO SECTION */}
      <section className="vehicle-hero">
        <div className="vehicle-hero-content">

          <span className="vehicle-eyebrow">
            RIDERENT PREMIUM COLLECTION
          </span>

          <h1>
            Find Your Perfect <span>Ride.</span>
          </h1>

          <p>
            Explore premium cars and bikes. Choose your favourite
            vehicle and make every journey memorable.
          </p>

          <div className="vehicle-hero-stats">
            <div>
              <strong>{allVehicles.length}+</strong>
              <small>Vehicles</small>
            </div>

            <div>
              <strong>10+</strong>
              <small>Brands</small>
            </div>

            <div>
              <strong>24/7</strong>
              <small>Support</small>
            </div>
          </div>

        </div>
      </section>

      {/* VEHICLE SECTION */}
      <section className="vehicle-container">

        <div className="vehicle-heading">

          <div>
            <span className="vehicle-eyebrow">
              EXPLORE COLLECTION
            </span>

            <h2>Available Vehicles</h2>

            <p>
              Choose the perfect vehicle for your journey.
            </p>
          </div>

          <span className="vehicle-count">
            {filteredVehicles.length} vehicles found
          </span>

        </div>

        {/* TOOLBAR */}
        <div className="vehicle-toolbar">

          <div className="vehicle-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search vehicle or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="vehicle-categories">

            {["all", "car", "bike"].map((type) => (
              <button
                key={type}
                className={
                  category === type ? "active" : ""
                }
                onClick={() => setCategory(type)}
              >
                {type === "all"
                  ? "All Vehicles"
                  : type === "car"
                  ? "Cars"
                  : "Bikes"}
              </button>
            ))}

          </div>

          <div className="vehicle-sort">
            <ArrowUpDown size={17} />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* PRICE FILTER */}
        <div className="vehicle-filter">

          <SlidersHorizontal size={18} />

          <label>
            Maximum daily rent:
            <strong>
              ₹{maxPrice.toLocaleString("en-IN")}
            </strong>
          </label>

          <input
            type="range"
            min="400"
            max="6000"
            step="100"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Number(e.target.value))
            }
          />

        </div>

        {/* LOADING */}
        {loading && (
          <div className="vehicle-empty">
            <p>Loading vehicles...</p>
          </div>
        )}

        {/* VEHICLE GRID */}
        {!loading && (
          <div className="vehicle-grid">

            {filteredVehicles.map((vehicle) => {

              const isFavorite = favorites.some(
                (item) => item.id === vehicle.id
              );

              return (
                <article
                  className="premium-vehicle-card"
                  key={vehicle.id}
                >

                  <div className="vehicle-image-wrap">

                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "/images/vehicles/vehicle-placeholder.jpg";
                      }}
                    />

                    <span className="vehicle-type-tag">
                      {vehicle.type}
                    </span>

                    <button
                      className={`vehicle-wishlist ${
                        isFavorite ? "liked" : ""
                      }`}
                      onClick={() => toggleWishlist(vehicle)}
                      aria-label="Add to wishlist"
                    >
                      <Heart
                        size={19}
                        fill={
                          isFavorite
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                  </div>

                  <div className="vehicle-card-content">

                    <span className="vehicle-brand">
                      {vehicle.brand}
                    </span>

                    <h3>{vehicle.name}</h3>

                    <div className="vehicle-meta">

                      <span>
                        <MapPin size={15} />
                        {vehicle.location}
                      </span>

                      <span>
                        <Users size={15} />
                        {vehicle.seats} Seats
                      </span>

                      <span>
                        <Fuel size={15} />
                        {vehicle.fuel}
                      </span>

                    </div>

                    <div className="vehicle-card-bottom">

                      <div className="vehicle-price">

                        <strong>
                          ₹{vehicle.price.toLocaleString("en-IN")}
                        </strong>

                        <small>/ day</small>

                      </div>

                      <button
                        className="vehicle-book-btn"
                        onClick={() =>
                          navigate("/booking", {
                            state: { vehicle }
                          })
                        }
                      >
                        Book Now
                        <ArrowRight size={16} />
                      </button>

                    </div>

                    <button
                      className="vehicle-details-btn"
                      onClick={() =>
                        navigate("/vehicle-detail", {
                          state: { vehicle }
                        })
                      }
                    >
                      View Details
                    </button>

                  </div>

                </article>
              );
            })}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && filteredVehicles.length === 0 && (
          <div className="vehicle-empty">

            <Search size={35} />

            <h3>No vehicles found</h3>

            <p>
              Try changing your search or filters.
            </p>

            <button onClick={resetFilters}>
              Reset Filters
            </button>

          </div>
        )}

      </section>
    </main>
  );
}

export default VehicleListing;

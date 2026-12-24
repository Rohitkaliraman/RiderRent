import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CarFront,
  Bike,
  MapPin,
  CalendarDays,
  Search,
  ShieldCheck,
  Clock,
  Headphones,
  Star
} from "lucide-react";

function Home() {
  const [category, setCategory] = useState("car");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  function searchVehicles(e) {
    e.preventDefault();

    const params = new URLSearchParams({
      type: category,
      location: location,
      date: date
    });

    navigate`(/vehicles?${params.toString()})`;
  }

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <span className="tagline">
            YOUR JOURNEY, YOUR RULES
          </span>

          <h1>
            Find Your Perfect
            <span> Ride Today.</span>
          </h1>

          <p>
            Rent your favourite car or bike at affordable
            prices. Easy booking, secure payment and
            a comfortable journey.
          </p>

          <div className="hero-buttons">

            <Link to="/cars" className="primary-btn">
              Explore Cars
            </Link>

            <Link to="/bikes" className="outline-btn">
              Explore Bikes
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
            alt="Luxury rental car"
          />

          <div className="floating-card">
            <span>
              <Star size={16} fill="currentColor" />
              4.9/5
            </span>

            <p>Trusted Rental Service</p>
          </div>

        </div>

      </section>

      {/* Vehicle Search Section */}
      <section className="search-section">

        <div className="category-tabs">

          <button
            type="button"
            className={category === "car" ? "active" : ""}
            onClick={() => setCategory("car")}
          >
            <CarFront size={19} />
            Cars
          </button>

          <button
            type="button"
            className={category === "bike" ? "active" : ""}
            onClick={() => setCategory("bike")}
          >
            <Bike size={19} />
            Bikes
          </button>

        </div>

        <form
          className="search-box"
          onSubmit={searchVehicles}
        >

          <div className="search-field">

            <MapPin />

            <div>
              <label>Location</label>

              <input
                type="text"
                placeholder="Enter city"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
                required
              />
            </div>

          </div>

          <div className="search-field">

            <CalendarDays />

            <div>
              <label>Pickup Date</label>

              <input
                type="date"
                value={date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) =>
                  setDate(e.target.value)
                }
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="search-btn"
          >
            <Search size={18} />
            Search
          </button>

        </form>

      </section>

      {/* Features Section */}
      <section className="features">

        <div className="section-heading">

          <span>WHY CHOOSE US</span>

          <h2>Make Your Journey Easy</h2>

          <p>
            Everything you need for a comfortable ride.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">

            <ShieldCheck />

            <h3>Safe & Secure</h3>

            <p>
              Verified vehicles and secure booking experience.
            </p>

          </div>

          <div className="feature-card">

            <Clock />

            <h3>Quick Booking</h3>

            <p>
              Book your favourite vehicle in just a few steps.
            </p>

          </div>

          <div className="feature-card">

            <Headphones />

            <h3>24/7 Support</h3>

            <p>
              Customer support whenever you need assistance.
            </p>

          </div>

        </div>

      </section>

      {/* Call To Action */}
      <section className="cta">

        <h2>Ready for Your Next Journey?</h2>

        <p>
          Choose your vehicle and start exploring.
        </p>

        <Link to="/cars" className="primary-btn">
          Book Your Ride
        </Link>

      </section>

    </div>
  );
}

export default Home;
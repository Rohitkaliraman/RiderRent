
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CarFront, Bike, MapPin, CalendarDays, Search,
  ShieldCheck, Clock, Headphones, Star,
  ArrowRight, CheckCircle2, Zap, Award
} from "lucide-react";
import "./Home.css";

function Home() {
  const [category, setCategory] = useState("car");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();

  function searchVehicles(e) {
    e.preventDefault();

    const params = new URLSearchParams({
      type: category,
      location,
      date
    });

    navigate(`/vehicles?${params.toString()}`);
  }

  return (
    <main className="premium-home">

      {/* HERO */}
      <section className="premium-hero">

        <div className="hero-glow"></div>

        <div className="premium-hero-content">

          <div className="premium-badge">
            <Zap size={15} />
            PREMIUM CAR & BIKE RENTALS
          </div>

          <h1>
            Drive Your
            <span> Dreams.</span>
            <br />
            Explore The
            <span> World.</span>
          </h1>

          <p>
            Discover premium cars and bikes for every journey.
            Easy booking, transparent pricing and unforgettable rides.
          </p>

          <div className="premium-hero-actions">
            <Link to="/cars" className="premium-primary-btn">
              Explore Vehicles <ArrowRight size={18} />
            </Link>

            <Link to="/bikes" className="premium-secondary-btn">
              Explore Bikes
            </Link>
          </div>

          <div className="hero-trust">

            <div className="trust-rating">
              <Star size={17} fill="#fbbf24" color="#fbbf24" />
              <strong>4.9/5</strong>
            </div>

            <span>Premium rental experience</span>

          </div>

        </div>

        <div className="premium-hero-image">

          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&auto=format&fit=crop&q=85"
            alt="Premium luxury car"
          />

          <div className="hero-image-overlay"></div>

          <div className="hero-floating-card">
            <div className="floating-icon">
              <Award size={23} />
            </div>
            <div>
              <strong>Premium Experience</strong>
              <span>Every ride matters.</span>
            </div>
          </div>

        </div>

      </section>

      {/* SEARCH */}
      <section className="premium-search-section">

        <div className="search-heading">
          <span>FIND YOUR RIDE</span>
          <h2>Where would you like to go?</h2>
        </div>

        <div className="premium-search-card">

          <div className="premium-category-tabs">

            <button
              type="button"
              className={category === "car" ? "selected" : ""}
              onClick={() => setCategory("car")}
            >
              <CarFront size={20} /> Cars
            </button>

            <button
              type="button"
              className={category === "bike" ? "selected" : ""}
              onClick={() => setCategory("bike")}
            >
              <Bike size={20} /> Bikes
            </button>

          </div>

          <form onSubmit={searchVehicles} className="premium-search-form">

            <div className="premium-input-group">
              <MapPin size={22} />
              <div>
                <label>Pickup Location</label>
                <input
                  type="text"
                  placeholder="Enter your city"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="premium-input-group">
              <CalendarDays size={22} />
              <div>
                <label>Pickup Date</label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="premium-search-btn">
              <Search size={19} />
              Find Ride
            </button>

          </form>

        </div>

      </section>

      {/* STATS */}
      <section className="premium-stats">

        <div>
          <h2>500+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>100+</h2>
          <p>Premium Vehicles</p>
        </div>

        <div>
          <h2>4.9/5</h2>
          <p>Customer Rating</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </section>

      {/* FEATURES */}
      <section className="premium-features">

        <div className="premium-section-heading">
          <span>WHY RIDERENT</span>
          <h2>Experience The Difference</h2>
          <p>
            Everything you need for a smooth and memorable journey.
          </p>
        </div>

        <div className="premium-feature-grid">

          <div className="premium-feature-card">
            <div className="premium-feature-icon">
              <ShieldCheck size={30} />
            </div>
            <h3>Safe & Secure</h3>
            <p>
              Verified vehicles and a secure booking experience
              for every customer.
            </p>
            <CheckCircle2 size={19} className="feature-check" />
          </div>

          <div className="premium-feature-card">
            <div className="premium-feature-icon">
              <Clock size={30} />
            </div>
            <h3>Quick Booking</h3>
            <p>
              Find and book your favourite vehicle
              in just a few simple steps.
            </p>
            <CheckCircle2 size={19} className="feature-check" />
          </div>

          <div className="premium-feature-card">
            <div className="premium-feature-icon">
              <Headphones size={30} />
            </div>
            <h3>24/7 Assistance</h3>
            <p>
              Get assistance whenever you need help
              during your rental journey.
            </p>
            <CheckCircle2 size={19} className="feature-check" />
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="premium-cta">

        <div>
          <span>YOUR NEXT ADVENTURE STARTS HERE</span>
          <h2>Ready To Hit The Road?</h2>
          <p>
            Your perfect ride is just one booking away.
          </p>
        </div>

        <Link to="/vehicles" className="premium-cta-btn">
          Book Your Ride <ArrowRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default Home;


import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">♻</span>
          FoodBridge
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Our Impact</a>
          <a href="#donations" onClick={() => setMenuOpen(false)}>Donations</a>
        </nav>

        <a className="nav-button" href="#donations">Explore Food</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">LESS WASTE. MORE HOPE.</span>
            <h1>
              Good food deserves
              <span> a second chance.</span>
            </h1>
            <p>
              FoodBridge connects surplus food from restaurants, hostels,
              and stores with NGOs and communities that need it most.
              Together, we can turn food waste into meaningful impact.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#donations">
                Explore Donations →
              </a>
              <a className="secondary-button" href="#how-it-works">
                How It Works
              </a>
            </div>

            <div className="trust-note">
              <span className="trust-dot" />
              Connecting food donors with communities in need
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
              alt="A freshly prepared meal made with vegetables"
            />
            <div className="floating-card">
              <span className="floating-icon">♡</span>
              <div>
                <strong>Share more. Waste less.</strong>
                <p>Every meal can make a difference.</p>
              </div>
            </div>
            <div className="visual-tag">Food for everyone 🌱</div>
          </div>
        </section>

        <section className="impact" id="impact">
          <div className="impact-heading">
            <span className="eyebrow">OUR MISSION</span>
            <h2>Small actions. Real change.</h2>
          </div>

          <div className="impact-grid">
            <article className="impact-card">
              <span className="impact-icon">🍲</span>
              <h3>Rescue Surplus Food</h3>
              <p>Give perfectly usable surplus food another purpose instead of letting it go to waste.</p>
            </article>
            <article className="impact-card">
              <span className="impact-icon">🤝</span>
              <h3>Connect Communities</h3>
              <p>Help donors and verified organizations coordinate food donations and collections.</p>
            </article>
            <article className="impact-card">
              <span className="impact-icon">🌍</span>
              <h3>Create Lasting Impact</h3>
              <p>Track completed pickups and understand how each contribution helps the community.</p>
            </article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="eyebrow">SIMPLE BY DESIGN</span>
          <h2>How FoodBridge works</h2>
          <div className="steps-grid">
            <article className="step-card">
              <span>01</span>
              <h3>Donors list food</h3>
              <p>Add food details, quantity, pickup location, and collection deadline.</p>
            </article>
            <article className="step-card">
              <span>02</span>
              <h3>NGOs find matches</h3>
              <p>Discover relevant donations and review suggested recipient matches.</p>
            </article>
            <article className="step-card">
              <span>03</span>
              <h3>Coordinate pickup</h3>
              <p>Confirm requests, arrange collection, and update pickup status.</p>
            </article>
          </div>
        </section>

        <section className="donations-section" id="donations">
          <div>
            <span className="eyebrow">GET INVOLVED</span>
            <h2>Be part of the solution.</h2>
            <p>Whether you have surplus food or help distribute it, there's a place for you on FoodBridge.</p>
          </div>
          <div className="donation-actions">
            <a className="primary-button" href="mailto:hello@foodbridge.example?subject=FoodBridge%20Donor%20Interest">
              I'm a Food Donor
            </a>
            <a className="light-button" href="mailto:hello@foodbridge.example?subject=FoodBridge%20NGO%20Interest">
              I'm an NGO
            </a>
          </div>
          <p className="demo-note">Project preview: these contact links are placeholders. We'll connect real registration and donation features in later steps.</p>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-icon">♻</span>
          FoodBridge
        </a>
        <p>Building a future where good food reaches the people who need it.</p>
        <span>© {new Date().getFullYear()} FoodBridge · Student project</span>
      </footer>
    </div>
  );
}

export default App;

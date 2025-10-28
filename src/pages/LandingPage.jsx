import React, { useState } from "react";
import "../styles/LandingPage.css";
import "../styles/Navbar.css";
import "../styles/Footer.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const LandingPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page">
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <h1>
            Simplify Your Ticketing with{" "}
            <span className="highlight">TicketEazi</span>
          </h1>
          <p>
            Manage, book, and track your event tickets with ease and flexibility.
            Built for speed, comfort, and modern simplicity.
          </p>
          <div className="hero-buttons">
            <a href="/login" className="cta-btn primary">Login</a>
            <a href="/get-started" className="cta-btn secondary">Get Started</a>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="wave-wrapper">
          <svg
            className="hero-wave"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
          >
            <path
              fill="#0b0c10"
              fillOpacity="1"
              d="M0,96L48,101.3C96,107,192,117,288,122.7C384,128,480,128,576,133.3C672,139,768,149,864,165.3C960,181,1056,203,1152,213.3C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="about" id="about">
        <h2>About TicketEazi</h2>
        <p>
          TicketEazi is your go-to event platform for discovering, booking, and
          managing events effortlessly. Whether it's concerts, conferences, or
          meetups — we bring convenience to your fingertips with real-time
          access and smooth digital tickets.
        </p>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="testimonials" id="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <p>
              “TicketEazi made my concert booking so easy! I had my ticket in
              minutes. Definitely using it again.”
            </p>
            <h4>- Sarah L.</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “Super smooth experience. I love how organized everything feels
              from start to finish.”
            </p>
            <h4>- Daniel K.</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “Reliable and fast. I use TicketEazi for all my event bookings.
              It’s a must-have!”
            </p>
            <h4>- Precious O.</h4>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}

      <Footer />
    </div>
  );
};

export default LandingPage;

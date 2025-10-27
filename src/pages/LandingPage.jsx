import React, { useState } from "react";
import "./LandingPage.css";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const LandingPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">TicketEazi</div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="login-btn" onClick={() => setMenuOpen(false)}>Login</button>
        </div>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Effortless Ticket Management for Everyone</h1>
          <p>
            Manage, track, and resolve support tickets seamlessly — all from one
            intuitive dashboard.
          </p>
          <div className="hero-buttons">
            <button className="cta-btn primary">Get Started</button>
            <button className="cta-btn secondary">Learn More</button>
          </div>
        </div>

        {/* Decorative Circle */}
        <div className="circle-decor"></div>

        {/* Wave Background */}
        <svg
          className="wave"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#1f2833"
            fillOpacity="1"
            d="M0,64L60,74.7C120,85,240,107,360,128C480,149,600,171,720,165.3C840,160,960,128,1080,122.7C1200,117,1320,139,1380,149.3L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2>About TicketEazi</h2>
        <p>
          TicketEazi is your all-in-one solution for managing tickets efficiently.
          From tracking open requests to resolving issues, it helps teams stay
          organized and focused — with speed and clarity.
        </p>
        <button className="about-btn">Learn More</button>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <h2>What Our Users Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"TicketEazi made our support process so much smoother. Love it!"</p>
            <span>- Jane D.</span>
          </div>
          <div className="testimonial-card">
            <p>"A must-have tool for any customer support team."</p>
            <span>- Mark R.</span>
          </div>
          <div className="testimonial-card">
            <p>"Intuitive, fast, and reliable. Highly recommend!"</p>
            <span>- Alice S.</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-icons">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FaGithub className="icon github" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedin className="icon linkedin" />
          </a>
          <a href="https://wa.me/2340000000000" target="_blank" rel="noreferrer">
            <FaWhatsapp className="icon whatsapp" />
          </a>
          <a href="mailto:example@email.com" target="_blank" rel="noreferrer">
            <FaEnvelope className="icon email" />
          </a>
        </div>
        <p>© 2025 TicketEazi. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;

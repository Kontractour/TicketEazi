import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>TicketEazi</h3>
        <p>Making ticket management easier, faster, and smarter.</p>
        <div className="social-icons">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://wa.me/2349012345678" target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
          <a href="mailto:support@ticketeazi.com">
            <FaEnvelope />
          </a>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} TicketEazi. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

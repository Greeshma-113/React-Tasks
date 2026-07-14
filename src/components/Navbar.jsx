import React from 'react';

export default function Navbar() {
  return (
    <nav className="portfolio-navbar">
      <div className="portfolio-nav-container">
        <a href="#portfolio-home" className="portfolio-logo">
          <span className="dot"></span> DEV.PORTFOLIO
        </a>
        <ul className="portfolio-nav-links">
          <li><a href="#about-section">About</a></li>
          <li><a href="#skills-section">Skills</a></li>
          <li><a href="#experience-section">Projects</a></li>
          <li><a href="#contact-section">Contact</a></li>
        </ul>
        <button className="portfolio-cta">Get In Touch</button>
      </div>
    </nav>
  );
}

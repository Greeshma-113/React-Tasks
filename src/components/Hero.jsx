import React from 'react';

export default function Hero() {
  return (
    <section className="portfolio-hero" id="portfolio-home">
      <div className="portfolio-hero-glow"></div>
      <div className="portfolio-hero-content">
        <span className="hero-welcome">WELCOME TO MY WORLD</span>
        <h1 className="hero-title">
          Building Digital <span className="gradient-text">Experiences</span> & Interactive Interfaces
        </h1>
        <p className="hero-subtitle">
          I am a Frontend Engineer specializing in React, responsive design, and CSS architecture. Welcome to my showcase of modern web components.
        </p>
        <div className="hero-actions">
          <a href="#about-section" className="hero-btn-primary">About Me</a>
          <a href="#skills-section" className="hero-btn-secondary">My Skills</a>
        </div>
      </div>
    </section>
  );
}

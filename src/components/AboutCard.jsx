import React from 'react';

export default function AboutCard() {
  return (
    <section className="portfolio-about" id="about-section">
      <div className="portfolio-card-container">
        <div className="about-grid">
          <div className="about-visual">
            <div className="visual-box">
              <span className="years-exp">3+</span>
              <span className="exp-text">Years of Building Interfaces</span>
            </div>
          </div>
          <div className="about-content">
            <span className="about-label">WHO I AM</span>
            <h2 className="about-title">Crafting Clean Code and High-Fidelity Design</h2>
            <p className="about-text">
              I focus on the intersection of design and technology, creating products that are both visually beautiful and highly performant. I believe in writing modular, accessible, and clean React code with optimized CSS structures.
            </p>
            <div className="about-highlights">
              <div className="highlight-box">
                <h4>Core Philosophy</h4>
                <p>Component modularity, standard web practices, and visual excellence.</p>
              </div>
              <div className="highlight-box">
                <h4>Design Focus</h4>
                <p>Ensuring 100% responsiveness, accessibility, and interactive animations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

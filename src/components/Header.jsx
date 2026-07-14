import React from 'react';

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">ReactShowcase</span>
        </div>
        <nav className="header-nav">
          <button
            className={`nav-btn ${activeTab === 'showcase' ? 'active' : ''}`}
            onClick={() => setActiveTab('showcase')}
          >
            🧩 Component Showcase
          </button>
          <button
            className={`nav-btn ${activeTab === 'portfolio' ? 'active' : ''}`}
            onClick={() => setActiveTab('portfolio')}
          >
            💼 Portfolio Page
          </button>
        </nav>
      </div>
    </header>
  );
}

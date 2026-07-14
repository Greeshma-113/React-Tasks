import React from 'react';

export default function ServiceCard({ Icon, title, description, onLearnMore }) {
  return (
    <div className="service-card">
      <div className="service-icon-container">
        {Icon && <Icon className="service-card-icon" size={28} />}
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <button className="service-learn-more-btn" onClick={onLearnMore}>
        Learn More <span className="arrow">→</span>
      </button>
    </div>
  );
}

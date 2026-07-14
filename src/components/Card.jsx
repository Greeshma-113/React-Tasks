import React from 'react';

export default function Card({ image, title, description, buttonText = "View Details", onButtonClick }) {
  return (
    <div className="custom-card">
      <div className="card-image-container">
        <img src={image} alt={title} className="card-image" loading="lazy" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button className="card-button" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}

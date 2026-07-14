import React from 'react';
import { MapPin } from 'lucide-react';

export default function TravelCard({ image, place, country, description }) {
  return (
    <div className="travel-card">
      <div className="travel-img-container">
        <img src={image} alt={place} className="travel-img" loading="lazy" />
        <div className="travel-badge">
          <MapPin size={12} style={{ marginRight: '4px' }} />
          <span>{country}</span>
        </div>
      </div>
      <div className="travel-info">
        <h3 className="travel-place">{place}</h3>
        <p className="travel-description">{description}</p>
        <button className="travel-btn">Explore Destination</button>
      </div>
    </div>
  );
}

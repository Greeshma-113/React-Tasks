import React from 'react';
import { Star, MapPin } from 'lucide-react';

export default function RestaurantCard({ image, name, cuisine, rating, location }) {
  return (
    <div className="restaurant-card">
      <div className="restaurant-img-container">
        <img src={image} alt={name} className="restaurant-img" loading="lazy" />
        <div className="restaurant-rating">
          <Star size={12} className="star-icon filled" style={{ marginRight: '4px' }} />
          <span>{rating}</span>
        </div>
      </div>
      <div className="restaurant-info">
        <h3 className="restaurant-name">{name}</h3>
        <p className="restaurant-cuisine">{cuisine}</p>
        <div className="restaurant-location">
          <MapPin size={14} className="location-icon" />
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Star } from 'lucide-react';

export default function MovieCard({ poster, title, genre, rating, year }) {
  // Render stars based on rating (e.g., 5-star scale)
  const renderStars = () => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          className={i <= floorRating ? "star-icon filled" : "star-icon"}
        />
      );
    }
    return stars;
  };

  return (
    <div className="movie-card">
      <div className="movie-poster-container">
        <img src={poster} alt={title} className="movie-poster" loading="lazy" />
        <span className="movie-year">{year}</span>
      </div>
      <div className="movie-info">
        <span className="movie-genre">{genre}</span>
        <h3 className="movie-title">{title}</h3>
        <div className="movie-rating">
          <div className="stars">{renderStars()}</div>
          <span className="rating-value">{rating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

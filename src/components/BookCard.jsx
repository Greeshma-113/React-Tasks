import React from 'react';
import { Tag, BookOpen } from 'lucide-react';

export default function BookCard({ cover, title, author, price, category }) {
  return (
    <div className="book-card">
      <div className="book-cover-container">
        <img src={cover} alt={title} className="book-cover" loading="lazy" />
        <div className="book-category">
          <Tag size={12} style={{ marginRight: '4px' }} />
          <span>{category}</span>
        </div>
      </div>
      <div className="book-info">
        <h3 className="book-title">{title}</h3>
        <p className="book-author">By {author}</p>
        <div className="book-footer">
          <span className="book-price">${price.toFixed(2)}</span>
          <button className="book-buy-btn">
            <BookOpen size={14} style={{ marginRight: '4px' }} />
            Read
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function GridShowcase() {
  // Generate data for 12 cards
  const cards = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Showcase Card ${i + 1}`,
    metric: `${Math.floor(Math.random() * 900) + 100}`,
    change: `+${(Math.random() * 15).toFixed(1)}%`,
    description: `This is card #${i + 1} demonstrating a responsive CSS Grid layout in React. It automatically adapts to different screen sizes.`
  }));

  return (
    <div className="grid-showcase-container">
      <div className="showcase-header">
        <h2>Responsive 12-Card Grid Layout</h2>
        <p>Using CSS Grid (1fr / 2fr / 3fr / 4fr columns depending on screen width) for seamless responsiveness.</p>
      </div>
      <div className="responsive-12-card-grid">
        {cards.map(card => (
          <div className="grid-showcase-card" key={card.id}>
            <div className="grid-card-decor"></div>
            <div className="grid-card-body">
              <span className="grid-card-tag">Metric #{card.id}</span>
              <h3 className="grid-card-title">{card.title}</h3>
              <div className="grid-card-metric-row">
                <span className="grid-card-metric">{card.metric}</span>
                <span className="grid-card-change">{card.change}</span>
              </div>
              <p className="grid-card-desc">{card.description}</p>
            </div>
            <div className="grid-card-footer">
              <button className="grid-card-action">Analyze</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

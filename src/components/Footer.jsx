import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>ReactShowcase</h3>
          <p>Exploring and building beautiful, responsive UI components with React and modern CSS.</p>
        </div>
        
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><a href="#showcase">Showcase</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#components">Components</a></li>
          </ul>
        </div>
        
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">Twitter</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} ReactShowcase. Created with ❤️ for PFSD.</p>
      </div>
    </footer>
  );
}

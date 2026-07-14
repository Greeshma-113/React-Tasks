import React from 'react';

export default function SkillsCard() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Vite & build systems"]
    },
    {
      title: "CSS & Design Systems",
      skills: ["Responsive Layouts", "Flexbox & CSS Grid", "Custom Properties", "Glassmorphism"]
    },
    {
      title: "Tools & Workflow",
      skills: ["Git & Version Control", "NPM & Dependency Management", "ESLint & Oxlint", "DevTools Auditing"]
    }
  ];

  return (
    <section className="portfolio-skills" id="skills-section">
      <div className="portfolio-card-container">
        <span className="skills-label">MY STACK</span>
        <h2 className="skills-section-title">Technical Expertise</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skills-category-card" key={index}>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <span className="skill-badge" key={idx}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

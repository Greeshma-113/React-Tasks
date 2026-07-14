import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import AboutCard from './AboutCard';
import SkillsCard from './SkillsCard';
import Footer from './Footer';

export default function Portfolio() {
  return (
    <div className="portfolio-page-wrapper">
      <Navbar />
      <Hero />
      <AboutCard />
      <SkillsCard />
      <Footer />
    </div>
  );
}

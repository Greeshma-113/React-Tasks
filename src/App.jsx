import React, { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import Profile from './components/Profile';
import Card from './components/Card';
import EmployeeCard from './components/EmployeeCard';
import CourseCard from './components/CourseCard';
import MovieCard from './components/MovieCard';
import BookCard from './components/BookCard';
import RestaurantCard from './components/RestaurantCard';
import TravelCard from './components/TravelCard';
import TeamCard from './components/TeamCard';
import ServiceCard from './components/ServiceCard';
import GridShowcase from './components/GridShowcase';
import Portfolio from './components/Portfolio';

// Lucide Icon Imports for Service/Feature components
import { 
  Settings, ShieldCheck, TrendingUp, Code, 
  Cpu, Layers, Globe, Database, Smartphone, Sparkles, Zap, Cloud 
} from 'lucide-react';

import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('showcase');
  const [ambientGlow, setAmbientGlow] = useState(true);

  // Toggle ambient style class on document body
  const toggleGlow = () => {
    setAmbientGlow(!ambientGlow);
    const bodyClass = document.body.classList;
    if (ambientGlow) {
      bodyClass.add('light-glow');
    } else {
      bodyClass.remove('light-glow');
    }
  };

  // Mock Data definitions for components
  const students = [
    {
      id: 1,
      name: "Sophia Martinez",
      description: "Computer Science Major. GPA: 3.9. Passionate about Artificial Intelligence and Machine Learning.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      name: "Ethan Henderson",
      description: "Information Technology Major. GPA: 3.7. Interested in Cybersecurity, Cloud Systems, and DevOps.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      name: "Chloe Harrison",
      description: "Software Engineering Major. GPA: 3.8. Focuses on Human-Computer Interaction and UI Development.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const products = [
    {
      id: 1,
      title: "Zenith Pro Laptop",
      description: "High performance workstation with 32GB RAM, 1TB SSD, and next-generation GPU.",
      image: "https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      title: "Aero X1 Mobile",
      description: "Edge-to-edge OLED display phone, equipped with a 108MP camera and long-lasting battery life.",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      title: "Chronos Smartwatch",
      description: "Elegant health tracker with heart rate auditing, sleep monitoring, and GPS logging.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 4,
      title: "Aura Noise-Cancelling Headphones",
      description: "Wireless hybrid ANC headphones featuring studio-quality acoustics and ergonomic earcups.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 5,
      title: "Clicky RGB Keyboard",
      description: "Mechanical hot-swappable keyboard with tactile linear switches and dynamic lighting patterns.",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const employees = [
    { id: 1, name: "David Vance", designation: "Lead Architect", salary: 145000, department: "Engineering" },
    { id: 2, name: "Maria Reynolds", designation: "Senior UX Designer", salary: 118000, department: "Product Design" },
    { id: 3, name: "Jason Wright", designation: "Product Owner", salary: 125000, department: "Management" }
  ];

  const courses = [
    { id: 1, name: "Full-Stack Web Development", duration: "12 Weeks", trainer: "Dr. Sarah Jenkins", fee: 999 },
    { id: 2, name: "Advanced UI/UX Architectures", duration: "8 Weeks", trainer: "Michael Kael", fee: 750 },
    { id: 3, name: "Intro to Cloud Engineering", duration: "6 Weeks", trainer: "Alex Rivera", fee: 500 }
  ];

  const movies = [
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi / Thriller",
      rating: 4.8,
      year: 2010,
      poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      title: "Interstellar",
      genre: "Sci-Fi / Adventure",
      rating: 4.9,
      year: 2014,
      poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      title: "Dune: Part Two",
      genre: "Epic Sci-Fi",
      rating: 4.7,
      year: 2024,
      poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const books = [
    {
      id: 1,
      title: "Clean Code",
      author: "Robert C. Martin",
      price: 39.99,
      category: "Software Development",
      cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      title: "Design Patterns",
      author: "Erich Gamma et al.",
      price: 49.50,
      category: "Computer Science",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      title: "Refactoring Architectures",
      author: "Martin Fowler",
      price: 44.95,
      category: "Code Optimization",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const restaurants = [
    {
      id: 1,
      name: "The Gourmet Kitchen",
      cuisine: "French Contemporary",
      rating: 4.8,
      location: "Downtown Plaza, NY",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      name: "Sushi Master",
      cuisine: "Traditional Japanese",
      rating: 4.9,
      location: "East Village, SF",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      name: "Pizzeria Bella",
      cuisine: "Italian Stone-Oven",
      rating: 4.6,
      location: "Little Italy, Chicago",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const travelDestinations = [
    {
      id: 1,
      place: "Romantic Paris",
      country: "France",
      description: "Stroll along the historic River Seine and explore high fashion, gourmet gastronomy, and the art museums of the Louvre.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      place: "Neon Tokyo",
      country: "Japan",
      description: "Experience the vibrant combination of ultra-modern skyscrapers, glowing neon lights, and ancient spiritual temples.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      place: "Tropical Bali",
      country: "Indonesia",
      description: "Relax on scenic pristine beaches, visit dramatic volcanic mountains, and experience cultural temple ceremonies.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Amanda Cole",
      role: "Lead Engineer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 2,
      name: "Marcus Aurelius",
      role: "Architect Director",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300"
    },
    {
      id: 3,
      name: "Liam O'Connor",
      role: "Product strategist",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const services = [
    { id: 1, title: "Cloud Architecture", description: "Scalable cloud infrastructures engineered for peak performance and stability.", Icon: Settings },
    { id: 2, title: "Cybersecurity Audit", description: "Comprehensive threat analysis and data security measures to protect your digital assets.", Icon: ShieldCheck },
    { id: 3, title: "Performance Tuning", description: "Advanced optimization strategies to supercharge system and application rendering speeds.", Icon: TrendingUp },
    { id: 4, title: "Custom Engineering", description: "Bespoke software development tailored to fulfill specific corporate workflows.", Icon: Code }
  ];

  const companyFeatures = [
    { id: 1, title: "Quantum Compute", description: "Unprecedented computational velocity for complex matrix solving.", Icon: Cpu },
    { id: 2, title: "Multi-Layer Cache", description: "Ultra-low latency data structures returning queries in microseconds.", Icon: Layers },
    { id: 3, title: "Global CDN Edge", description: "Nodes stationed worldwide to distribute static media packages.", Icon: Globe },
    { id: 4, title: "Unified Database", description: "Real-time sync between relational structures and document stores.", Icon: Database },
    { id: 5, title: "Adaptive App Layouts", description: "Renders seamlessly on mobile viewports and large desktop arrays.", Icon: Smartphone },
    { id: 6, title: "Creative Sparkles", description: "Elegant CSS animations and layouts to enhance viewer satisfaction.", Icon: Sparkles },
    { id: 7, title: "High Voltage Flow", description: "Uncapped compilation bandwidth for instantaneous HMR updates.", Icon: Zap },
    { id: 8, title: "Resilient Hybrid Cloud", description: "Automatic failover mechanisms transferring workloads between servers.", Icon: Cloud }
  ];

  return (
    <div className="app-container">
      {/* 
        Requirement 3 & 4: Create Header component and render inside App.jsx.
        Pass state setters to header to switch views in the dashboard layout.
      */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Render selected view based on Tab state */}
      {activeTab === 'showcase' ? (
        /* Requirement 4: Create separate Header, Main, and Footer components and display them on the page. */
        <Main>
          {/* 
            Requirement 2: Replace the default React page with a custom heading, paragraph, and button.
            This banner implements interactive state changes on the visual mode.
          */}
          <section className="showcase-intro-banner fade-in">
            <h1 className="banner-title">Welcome to the Ultimate React Component Hub</h1>
            <p className="banner-desc">
              This interactive application displays the complete list of 20 distinct design components and layouts created for the PFSD React task. Utilize the toggles to switch modes or click below to trigger a custom visual experience.
            </p>
            <button className="banner-btn" onClick={toggleGlow}>
              {ambientGlow ? "💡 Switch to Light Glow" : "🌙 Switch to Dark Obsidian"}
            </button>
          </section>

          {/* Requirement 5: Create a Profile component displaying name, college, course, and city. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Developer Profile (Req 5)</h2>
            <div className="profile-section-container">
              <Profile />
            </div>
          </section>

          {/* Requirement 7: Render 3 Student Cards using the same Card component with different data. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Student Showcase (Req 7)</h2>
            <div className="card-grid">
              {students.map(student => (
                <Card 
                  key={student.id}
                  image={student.image}
                  title={student.name}
                  description={student.description}
                  buttonText="View Record"
                  onButtonClick={() => alert(`Reviewing record of ${student.name}`)}
                />
              ))}
            </div>
          </section>

          {/* Requirement 8: Render 5 Product Cards (Laptop, Mobile, Watch, Headphones, Keyboard). */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Product Catalog (Req 8)</h2>
            <div className="card-grid">
              {products.map(prod => (
                <Card 
                  key={prod.id}
                  image={prod.image}
                  title={prod.title}
                  description={prod.description}
                  buttonText="Buy Now"
                  onButtonClick={() => alert(`Added ${prod.title} to cart!`)}
                />
              ))}
            </div>
          </section>

          {/* Requirement 9: Create Employee Cards showing name, designation, salary, and department. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Corporate Employees (Req 9)</h2>
            <div className="card-grid">
              {employees.map(emp => (
                <EmployeeCard 
                  key={emp.id}
                  name={emp.name}
                  designation={emp.designation}
                  salary={emp.salary}
                  department={emp.department}
                />
              ))}
            </div>
          </section>

          {/* Requirement 10: Build a Course Card displaying course name, duration, trainer, and fee. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Course Catalog (Req 10)</h2>
            <div className="card-grid">
              {courses.map(course => (
                <CourseCard 
                  key={course.id}
                  name={course.name}
                  duration={course.duration}
                  trainer={course.trainer}
                  fee={course.fee}
                />
              ))}
            </div>
          </section>

          {/* Requirement 11: Create a Movie Card showing poster, title, genre, rating, and release year. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Cinematic Movie Cards (Req 11)</h2>
            <div className="card-grid">
              {movies.map(movie => (
                <MovieCard 
                  key={movie.id}
                  poster={movie.poster}
                  title={movie.title}
                  genre={movie.genre}
                  rating={movie.rating}
                  year={movie.year}
                />
              ))}
            </div>
          </section>

          {/* Requirement 12: Create a Book Card displaying cover, title, author, price, and category. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Featured Book Cards (Req 12)</h2>
            <div className="card-grid">
              {books.map(book => (
                <BookCard 
                  key={book.id}
                  cover={book.cover}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  category={book.category}
                />
              ))}
            </div>
          </section>

          {/* Requirement 13: Design a Restaurant Card with image, restaurant name, cuisine, rating, and location. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Fine Dining Restaurants (Req 13)</h2>
            <div className="card-grid">
              {restaurants.map(rest => (
                <RestaurantCard 
                  key={rest.id}
                  image={rest.image}
                  name={rest.name}
                  cuisine={rest.cuisine}
                  rating={rest.rating}
                  location={rest.location}
                />
              ))}
            </div>
          </section>

          {/* Requirement 14: Create a Travel Destination Card showing image, place name, country, and description. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Travel Destinations (Req 14)</h2>
            <div className="card-grid">
              {travelDestinations.map(dest => (
                <TravelCard 
                  key={dest.id}
                  image={dest.image}
                  place={dest.place}
                  country={dest.country}
                  description={dest.description}
                />
              ))}
            </div>
          </section>

          {/* Requirement 15: Build a Team Member Card displaying profile image, name, role, and social media. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Executive Team Members (Req 15)</h2>
            <div className="card-grid">
              {teamMembers.map(member => (
                <TeamCard 
                  key={member.id}
                  image={member.image}
                  name={member.name}
                  role={member.role}
                />
              ))}
            </div>
          </section>

          {/* Requirement 16: Create a Service Card with an icon, service title, short description, and "Learn More" button. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">Company Services (Req 16)</h2>
            <div className="card-grid">
              {services.map(svc => (
                <ServiceCard 
                  key={svc.id}
                  Icon={svc.Icon}
                  title={svc.title}
                  description={svc.description}
                  onLearnMore={() => alert(`Navigating to ${svc.title} details page`)}
                />
              ))}
            </div>
          </section>

          {/* Requirement 17: Create 8 Feature Cards for a company website using reusable components. */}
          <section className="showcase-section fade-in">
            <h2 className="section-title">8 Website Features (Req 17)</h2>
            <div className="feature-grid">
              {companyFeatures.map(feat => (
                <ServiceCard 
                  key={feat.id}
                  Icon={feat.Icon}
                  title={feat.title}
                  description={feat.description}
                  onLearnMore={() => alert(`Reviewing technical specifications of ${feat.title}`)}
                />
              ))}
            </div>
          </section>

          {/* Requirement 18: Build a responsive grid layout displaying 12 cards with HTML and CSS in React. */}
          <section className="showcase-section fade-in" id="responsive-grid">
            <GridShowcase />
          </section>

        </Main>
      ) : (
        /* 
          Requirement 20: Create a simple Portfolio Home Page using reusable components 
          (Navbar, Hero, About Card, Skills Card, Footer) without using props or state.
        */
        <Portfolio />
      )}

      {/* Render base footer only on showcase view since portfolio includes its own static footer */}
      {activeTab === 'showcase' && <Footer />}
    </div>
  );
}

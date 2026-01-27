import React from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { config } from '../config/config';
import './HomePage.css';

const HomePage = ({ setActivePage }) => {
  return (
    <div className="home-page">
      {/* Animated Gradient Background */}
      <div className="home-gradient-bg">
        <div className="home-gradient-layer-1"></div>
        <div className="home-gradient-layer-2"></div>
      </div>

      {/* Large Floating Orbs */}
      <div className="home-orbs">
        <div className="home-orb home-orb-1"></div>
        <div className="home-orb home-orb-2"></div>
        <div className="home-orb home-orb-3"></div>
      </div>

      {/* Floating Particles */}
      <div className="home-particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="home-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      {/* Grid Pattern */}
      <div className="home-grid"></div>
      
      <div className="home-content">
        <div className="home-content-inner">
          <div className="home-badge">
            {config.title}
          </div>
          
          <h1 className="home-title">
            Building Digital
            <span className="home-title-gradient">
              Experiences
            </span>
          </h1>
          
          <p className="home-description">
            {config.description}
          </p>
          
          <div className="home-buttons">
            <button
              onClick={() => setActivePage('contact')}
              className="home-btn-primary"
            >
              Get In Touch
              <ChevronRight size={20} className="home-btn-icon" />
            </button>
            
            <a
              href={config.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="home-btn-secondary"
            >
              <ExternalLink size={20} />
              View Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

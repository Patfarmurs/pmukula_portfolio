import React from 'react';
import { User, Code } from 'lucide-react';
import { config } from '../config/config';
import { skills } from '../data/skills';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">About Me</h2>
          <div className="about-divider"></div>
        </div>

        <div className="about-content">
          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-header">
                <div className="about-card-icon about-card-icon-cyan">
                  <User size={24} />
                </div>
                <h3 className="about-card-title">My Journey</h3>
              </div>
              <p className="about-card-text">
                With 3 years of experience in software development, I specialize in creating intuitive and performant web applications. My passion lies in combining clean code with beautiful design to deliver exceptional user experiences.
              </p>
              <div className="about-achievements">
                <p className="about-achievement">
                  <span className="about-achievement-bullet">▸</span> 15+ production applications built
                </p>
                <p className="about-achievement">
                  <span className="about-achievement-bullet">▸</span> Improved load times by 40% on average
                </p>
                <p className="about-achievement">
                  <span className="about-achievement-bullet">▸</span> Led teams of 3-5 developers
                </p>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-header">
                <div className="about-card-icon about-card-icon-blue">
                  <Code size={24} />
                </div>
                <h3 className="about-card-title">What I Do</h3>
              </div>
              <p className="about-card-text">
                I build responsive web applications using modern frameworks and tools. From front-end development with React to full-stack solutions, I focus on writing maintainable code that scales with your business needs.
              </p>
            </div>
          </div>

          <div className="about-profile">
            <div className="about-profile-wrapper">
              <div className="about-profile-glow"></div>
              <div className="about-profile-card">
                <div className="about-profile-content">
                  <div className="about-profile-inner">
                    <img
                      src="/images/patrick-mukula.jpg"
                      alt="Patrick Mukula"
                      className="about-profile-image"
                    />
                    <p className="about-profile-name">{config.name}</p>
                    <p className="about-profile-title">{config.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-skills-section">
          <h3 className="about-skills-title">Technical Skills</h3>
          <div className="about-skills-grid">
            {skills.map((skill, idx) => (
              <div key={idx} className="about-skill-tag">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
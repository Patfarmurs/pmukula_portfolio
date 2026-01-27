import React from 'react';
import { ChevronRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectsPage.css';

const ProjectsPage = ({ setActivePage }) => {
  return (
    <div className="projects-page">
      <div className="projects-container">
        <div className="projects-header">
          <h2 className="projects-title">My Projects</h2>
          <div className="projects-divider"></div>
          <p className="projects-subtitle">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-image-overlay"></div>
                <div className="project-year-badge">
                  {project.year}
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">
                    {project.title}
                  </h3>
                </div>
                
                <p className="project-description">
                  {project.desc}
                </p>
                
                <div className="project-tech">
                  {project.tech.split(', ').map((tech, techIdx) => (
                    <span key={techIdx} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-demo"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-code"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p className="projects-cta-text">Want to see more of my work?</p>
          <button
            onClick={() => setActivePage('contact')}
            className="projects-cta-button"
          >
            Let's Talk
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;

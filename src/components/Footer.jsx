import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { config } from '../config/config';
import './Footer.css';

const Footer = ({ activePage, setActivePage, navigation }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              &lt;Dev/&gt;
            </div>
            <p className="footer-description">
              Building modern web experiences with passion and precision.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              {navigation.map((item) => {
                if (item.id === 'home' && activePage === 'home') return null;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className="footer-link"
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-social">
              <a href={config.github} target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Github size={20} />
              </a>
              <a href={config.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${config.email}`} className="footer-social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          <p>&copy; {new Date().getFullYear()} {config.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { Menu, X } from 'lucide-react';
import './NavBar.css';

const NavBar = ({ activePage, setActivePage, menuOpen, setMenuOpen, scrolled, navigation }) => {
  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-logo">
            &lt;Dev/&gt;
          </div>
          
          <div className="navbar-links">
            {navigation.map((item) => {
              if (item.id === 'home' && activePage === 'home') return null;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`nav-link ${activePage === item.id ? 'nav-link-active' : ''}`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar-mobile">
          {navigation.map((item) => {
            if (item.id === 'home' && activePage === 'home') return null;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setMenuOpen(false);
                }}
                className="navbar-mobile-link"
              >
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
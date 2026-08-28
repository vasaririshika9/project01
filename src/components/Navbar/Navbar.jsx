import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import SafetyIndicator from '../SafetyIndicator/SafetyIndicator';
import { useSession } from '../../context/SessionContext';
import { useDemo } from '../../context/DemoContext';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { comparisonItems } = useSession();
  const { demoMode, setDemoMode } = useDemo();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleToggleDemo = () => {
    setDemoMode(!demoMode);
  };

  return (
    <nav className="navbar glass">
      <div className="navbar__container container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">🌊</span>
          <span className="navbar__logo-text">IntentFlow</span>
        </Link>
        
        <div className="navbar__desktop-links">
          <NavLink to="/" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/discover" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
            Discover
          </NavLink>
          <NavLink to="/compare" className={({ isActive }) => `navbar__link navbar__link--compare ${isActive ? 'navbar__link--active' : ''}`}>
            Compare
            {comparisonItems && comparisonItems.length > 0 && (
              <span className="navbar__badge">{comparisonItems.length}</span>
            )}
          </NavLink>
          <NavLink to="/session-quality" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
            Session Quality
          </NavLink>
          <NavLink to="/impact" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
            Product Impact
          </NavLink>
        </div>

        <div className="navbar__right">
          {/* Quick Demo Mode Trigger */}
          <button 
            className={`navbar__demo-btn ${demoMode ? 'navbar__demo-btn--active' : ''}`}
            onClick={handleToggleDemo}
            title="Toggle Demo Presentation Panel (or press Ctrl+Shift+D)"
          >
            🎛️ Demo Mode
          </button>

          <div className="navbar__safety">
            <SafetyIndicator compact={true} />
          </div>

          <div className="navbar__avatar" title="Signed in as Alex (User)">
            <span className="navbar__avatar-text">A</span>
          </div>
          
          <button className="navbar__mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
            <span className={`hamburger ${isMobileMenuOpen ? 'hamburger--open' : ''}`}></span>
          </button>
        </div>
      </div>

      <div className={`navbar__mobile-drawer ${isMobileMenuOpen ? 'navbar__mobile-drawer--open' : ''}`}>
        <div className="navbar__mobile-links">
          <NavLink to="/" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={toggleMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/discover" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={toggleMobileMenu}>
            Discover
          </NavLink>
          <NavLink to="/compare" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={toggleMobileMenu}>
            Compare ({comparisonItems?.length || 0})
          </NavLink>
          <NavLink to="/session-quality" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={toggleMobileMenu}>
            Session Quality
          </NavLink>
          <NavLink to="/impact" className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`} onClick={toggleMobileMenu}>
            Product Impact
          </NavLink>
          
          <div className="navbar__mobile-extra">
            <button 
              className={`navbar__demo-btn ${demoMode ? 'navbar__demo-btn--active' : ''}`}
              onClick={() => {
                handleToggleDemo();
                toggleMobileMenu();
              }}
            >
              🎛️ Demo Mode: {demoMode ? 'Active' : 'Off'}
            </button>
            <div className="navbar__mobile-safety">
              <SafetyIndicator compact={false} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

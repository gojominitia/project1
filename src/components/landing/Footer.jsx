// src/components/landing/Footer.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    if (window.showInappPreloader) {
      window.showInappPreloader(path);
    } else {
      navigate(path);
    }
  };

  const socialLinks = [
    { icon: 'fab fa-twitter', label: 'Twitter', url: '#' },
    { icon: 'fab fa-facebook-f', label: 'Facebook', url: '#' },
    { icon: 'fab fa-instagram', label: 'Instagram', url: '#' },
    { icon: 'fab fa-reddit', label: 'Reddit', url: '#' },
    { icon: 'fab fa-youtube', label: 'YouTube', url: '#' },
    { icon: 'fab fa-discord', label: 'Discord', url: '#' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Social Links */}
        <div className="social-links">
          {socialLinks.map((link, index) => (
            <a 
              key={index}
              href={link.url} 
              className="social-link" 
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={link.icon}></i>
            </a>
          ))}
        </div>
        
        {/* Footer Links */}
        <div className="footer-links">
          <button 
            onClick={() => handleNavigation('/about')}
            className="footer-link"
          >
            About Us
          </button>
          <span className="footer-divider">•</span>
          <button 
            onClick={() => handleNavigation('/privacy')}
            className="footer-link"
          >
            Privacy Policy
          </button>
          <span className="footer-divider">•</span>
          <button 
            onClick={() => handleNavigation('/terms')}
            className="footer-link"
          >
            Terms of Service
          </button>
        </div>

        {/* Copyright */}
        <div className="copyright">
          &copy; 2025 YOTop10. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
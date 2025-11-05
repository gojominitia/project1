import React, { useEffect, useState } from 'react';
import './WelcomePreloader.css';

const WelcomePreloader = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-hide after 4 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Call onComplete only after animation completes
      setTimeout(() => {
        if (onComplete) {
          onComplete();
        }
      }, 800); // Wait for fadeOut animation
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="welcome-preloader-container">
      <div className="welcome-preloader-wrapper breathing">
        <div className="outer-rotating-circle">
          <div className="circle-wrapper">
            <div className="welcome-bars-container">
              <div className="welcome-preloader-bars">
                <div className="welcome-bar welcome-bar-1"></div>
                <div className="welcome-bar welcome-bar-2"></div>
                <div className="welcome-bar welcome-bar-3"></div>
                <div className="welcome-bar welcome-bar-4"></div>
                <div className="welcome-bar welcome-bar-5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="brand-attribution">
        <span>A product of</span>
        <div className="company-logo">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="One For All">
            <defs>
              <linearGradient id="g">
                <stop offset="0" stopColor="#00d4ff"/>
                <stop offset="1" stopColor="#0078ff"/>
              </linearGradient>
            </defs>

            <g transform="translate(60,60)">
              <g transform="rotate(-40)">
                <rect x="-36" y="-12" width="72" height="24" rx="12" ry="12"
                      fill="none" stroke="url(#g)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <g transform="rotate(40)">
                <rect x="-36" y="-12" width="72" height="24" rx="12" ry="12"
                      fill="none" stroke="#bcdfff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <circle cx="0" cy="0" r="5" fill="url(#g)"/>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default WelcomePreloader;
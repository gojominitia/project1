// src/components/preloaders/InappPreloader.jsx
import React, { useState, useEffect } from 'react';
import './InappPreloader.css';

const InappPreloader = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [loadingText, setLoadingText] = useState('Loading YOTop10');

  useEffect(() => {
    // Global function to show preloader
    window.showInappPreloader = (url = '/feed') => {
      console.log('🔄 InappPreloader: Showing for URL:', url);
      setIsVisible(true);
      setLoadingText('Loading YOTop10');
      
      // Auto-hide after 2 seconds and navigate
      setTimeout(() => {
        console.log('✅ InappPreloader: Complete, navigating to:', url);
        setIsVisible(false);
        window.location.href = url;
      }, 2000);

      return () => clearInterval(textInterval);
    };

    // Global function to hide preloader
    window.hideInappPreloader = () => {
      console.log('🎯 Hiding preloader');
      setIsVisible(false);
    };

    return () => {
      delete window.showInappPreloader;
      delete window.hideInappPreloader;
    };
  }, []);

  // Handle navigation clicks
  useEffect(() => {
    const handleNavigationClick = (e) => {
      const target = e.target.closest('a[href^="/"], .start-journey-btn, button[data-navigate]');
      
      if (target && !isVisible) {
        const href = target.getAttribute('href');
        const className = target.className || '';
        const text = (target.textContent || '').toLowerCase();

        // Skip conditions
        if (href === '#' || (href && href.startsWith('#')) || 
            target.getAttribute('target') === '_blank' ||
            target.closest('[role="dialog"], [aria-modal="true"]')) {
          return;
        }

        // Trigger for Start Journey buttons and internal links
        if (className.includes('start-journey') || 
            text.includes('start journey') || 
            text.includes('start ranking') ||
            (href && href.startsWith('/') && href !== '/')) {
          
          e.preventDefault();
          e.stopPropagation();
          
          console.log('🚀 Navigation detected, showing preloader');
          window.showInappPreloader(href || '/feed');
          return false;
        }
      }
    };

    document.addEventListener('click', handleNavigationClick, true);
    return () => document.removeEventListener('click', handleNavigationClick, true);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="inapp-preloader-overlay">
      <div className="inapp-preloader-modal">
        {/* Simple spinner */}
        <div className="preloader-spinner">
          <div className="spinner"></div>
        </div>
        
        {/* Loading text */}
        <div className="preloader-text">
          <h3>{loadingText}</h3>
          <p>Preparing your experience...</p>
        </div>
      </div>
    </div>
  );
};

export default InappPreloader;
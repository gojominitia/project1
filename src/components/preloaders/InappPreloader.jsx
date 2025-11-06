// src/components/preloaders/InappPreloader.jsx
'use client';

import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { useRouter } from 'next/navigation';
import './InappPreloader.css';

const InappPreloader = forwardRef((props, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loadingText, setLoadingText] = useState('Loading YOTop10');
  const router = useRouter();

  // Expose methods to parent components via ref
  useImperativeHandle(ref, () => ({
    startLoading: () => {
      console.log('🔄 InappPreloader: Starting loading');
      setIsVisible(true);
      setLoadingText('Loading YOTop10');
    },
    setPercentage: (percentage) => {
      setLoadingText(`Loading YOTop10... ${percentage}%`);
    },
    completeLoading: () => {
      console.log('✅ InappPreloader: Complete');
      setIsVisible(false);
      setLoadingText('Loading YOTop10');
    }
  }));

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
          setIsVisible(true);
          setLoadingText('Loading YOTop10');
          
          // Auto-hide after 2 seconds and navigate
          setTimeout(() => {
            console.log('✅ InappPreloader: Complete, navigating to:', href || '/feed');
            setIsVisible(false);
            router.push(href || '/feed');
          }, 2000);
          
          return false;
        }
      }
    };

    document.addEventListener('click', handleNavigationClick, true);
    return () => document.removeEventListener('click', handleNavigationClick, true);
  }, [isVisible, router]);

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
});

InappPreloader.displayName = 'InappPreloader';

export default InappPreloader;
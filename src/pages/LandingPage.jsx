// src/pages/LandingPage.jsx
import React, { useState, useEffect } from 'react';
import { LandingHeader } from '../components/layout';
import { 
  HeroSection, 
  FeaturesSection, 
  Footer, 
  BackgroundBlurs 
} from '../components/landing';
import { WelcomePreloader } from '../components/preloaders';
import LandingSearchModal from '../components/search/LandingSearchModal';

const LandingPage = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isSearchModalOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Prevent layout shift
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0';
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0';
    };
  }, [isSearchModalOpen]);

  const handleWelcomeComplete = () => {
    console.log('🔍 WelcomePreloader completed');
    setShowWelcome(false);
  };

  const handleSearchIconClick = (initialQuery = '') => {
    console.log('🔍 Opening search modal with query:', initialQuery);
    setSearchInitialQuery(initialQuery);
    setIsSearchModalOpen(true);
  };

  const handleCloseSearchModal = () => {
    console.log('🔍 Closing search modal');
    setIsSearchModalOpen(false);
    setSearchInitialQuery('');
  };

  // Prevent modal from closing when clicking inside
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <>
      {showWelcome ? (
        <WelcomePreloader onComplete={handleWelcomeComplete} />
      ) : (
        <div className="landing-page">
          <BackgroundBlurs />
          
          <LandingHeader onSearchIconClick={() => handleSearchIconClick('')} />
          <HeroSection 
            onSearchIconClick={handleSearchIconClick} 
          />
          <FeaturesSection />
          <Footer />

          {/* Landing Search Modal */}
          <LandingSearchModal 
            isOpen={isSearchModalOpen}
            onClose={handleCloseSearchModal}
            initialQuery={searchInitialQuery}
          />
        </div>
      )}
    </>
  );
};

export default LandingPage;
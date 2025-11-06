'use client';

import React from 'react';
import { HeroSection, FeaturesSection, Footer, BackgroundBlurs } from '../src/components/landing';
import LandingHeader from '../src/components/layout/headers/LandingHeader';
import { LandingSearchModal } from '../src/components/search';
import { useModal } from '../src/contexts/ModalContext';

export default function HomePage() {
  const { activeModal, closeModal, openModal } = useModal();

  const handleSearchIconClick = (searchTerm) => {
    console.log('🔍 Opening search modal with term:', searchTerm);
    openModal('search');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <BackgroundBlurs />
      
      {/* Navigation */}
      <LandingHeader onSearchIconClick={handleSearchIconClick} />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Modals */}
      <LandingSearchModal
        isOpen={activeModal === 'search'}
        onClose={closeModal}
      />
    </div>
  );
}
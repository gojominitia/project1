// src/components/layout/LandingHeader.jsx
import React from 'react';
import { useModal } from '../../../contexts/ModalContext';
import Logo from '../Logo';
import { ThemeToggle } from '../../shared';
import { Button } from '../../ui';

const LandingHeader = ({ onSearchIconClick }) => {
  const { openModal } = useModal();

  const handleLoginClick = () => {
    openModal('auth');
  };

  const handleSearchClick = (e) => {
    e.preventDefault();
    console.log('🔍 Header search icon clicked');
    onSearchIconClick('');
  };

  return (
    <nav className="landing-header">
      <div className="nav">
        <div className="nav-left">
          <Logo />
        </div>

        <div className="header-buttons">
          {/* Search Icon */}
          <button 
            onClick={handleSearchClick}
            className="search-icon-btn"
            aria-label="Search rankings"
            type="button"
          >
            <i className="fas fa-search"></i>
          </button>
          
          <ThemeToggle />
          
          <Button onClick={handleLoginClick}>        
            Login
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default LandingHeader;
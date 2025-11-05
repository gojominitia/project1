// src/components/layout/headers/FeedHeader.jsx - FIXED OPAQUE VERSION
import React, { useState, useRef, useEffect } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import Logo from '../Logo';
import { ThemeToggle } from '../../shared';

const FeedHeader = ({ onGetStarted, searchQuery, onSearchQueryChange, onSearchIconClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoSliding, setIsLogoSliding] = useState(false);
  const menuRef = useRef(null);
  const { openModal } = useModal();

  const handleLoginClick = () => {
    openModal('auth');
  };

  const handleMobileMenuToggle = () => {
    if (!isMobileMenuOpen) {
      setIsMobileMenuOpen(true);
      setTimeout(() => {
        setIsLogoSliding(true);
      }, 50);
    } else {
      closeMenu();
    }
  };

  const closeMenu = () => {
    setIsLogoSliding(false);
    setTimeout(() => {
      setIsMobileMenuOpen(false);
    }, 300);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeMenu();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && 
          !event.target.closest('.mobile-menu-button')) {
        closeMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navigationSections = [
    {
      title: 'Main Feed',
      items: [
        { 
          icon: 'fas fa-home', 
          label: 'Home Feed', 
          description: 'Discover trending content',
          action: () => window.location.href = '/feed',
          badge: 'Hot'
        },
        { 
          icon: 'fas fa-trophy', 
          label: 'Rankings', 
          description: 'Community voted rankings',
          action: () => window.location.href = '/feed?tab=rankings'
        },
        { 
          icon: 'fas fa-comments', 
          label: 'Arguments', 
          description: 'Join hot debates',
          action: () => window.location.href = '/feed?tab=arguments'
        },
        { 
          icon: 'fas fa-fire', 
          label: 'Trending', 
          description: "What's popular now",
          action: () => window.location.href = '/trending',
          badge: 'New'
        }
      ]
    },
    {
      title: 'Categories',
      items: [
        { 
          icon: 'fas fa-film', 
          label: 'Movies & TV', 
          description: 'Film rankings and debates',
          action: () => window.location.href = '/category/movies'
        },
        { 
          icon: 'fas fa-laptop', 
          label: 'Technology', 
          description: 'Tech reviews and comparisons',
          action: () => window.location.href = '/category/technology'
        },
        { 
          icon: 'fas fa-gamepad', 
          label: 'Gaming', 
          description: 'Games and consoles',
          action: () => window.location.href = '/category/gaming'
        },
        { 
          icon: 'fas fa-music', 
          label: 'Music', 
          description: 'Artists and albums',
          action: () => window.location.href = '/category/music'
        }
      ]
    },
    {
      title: 'Create Content',
      items: [
        { 
          icon: 'fas fa-plus-circle', 
          label: 'Create Ranking', 
          description: 'Start your own top 10 list',
          action: () => openModal('auth'),
          featured: true
        },
        { 
          icon: 'fas fa-comments', 
          label: 'Start Debate', 
          description: 'Create a new argument',
          action: () => openModal('auth')
        }
      ]
    }
  ];

  return (
    <>
      {/* Main Header - OPAQUE BACKGROUND */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border h-16 flex items-center">
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full px-4">
          {/* Logo */}
          <div className="flex-shrink-0 relative" style={{ height: '16px', width: '50px' }}>
            <div className={`transition-all duration-300 w-full h-full flex items-center scale-75 origin-left ${
              isLogoSliding ? 'opacity-30' : 'opacity-100'
            }`}>
              <Logo />
            </div>
            <div 
              className={`absolute top-0 left-0 w-full h-full flex items-center transition-all duration-300 scale-75 origin-left ${
                isLogoSliding ? 'opacity-0 -translate-x-4' : 'opacity-100 translate-x-0'
              }`}
            >
              <Logo />
            </div>
          </div>

          {/* Desktop Navigation - Simplified */}
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => window.location.href = '/feed'}
              className="text-text hover:text-accent transition-all font-medium text-sm flex items-center gap-1"
            >
              <i className="fas fa-home text-xs"></i>
              Home
            </button>
            <button 
              onClick={() => window.location.href = '/feed?tab=rankings'}
              className="text-text hover:text-accent transition-all font-medium text-sm flex items-center gap-1"
            >
              <i className="fas fa-trophy text-xs"></i>
              Rankings
            </button>
            <button 
              onClick={() => window.location.href = '/feed?tab=arguments'}
              className="text-text hover:text-accent transition-all font-medium text-sm flex items-center gap-1"
            >
              <i className="fas fa-comments text-xs"></i>
              Debates
            </button>
            <button 
              onClick={() => window.location.href = '/trending'}
              className="text-text hover:text-accent transition-all font-medium text-sm flex items-center gap-1"
            >
              <i className="fas fa-fire text-xs"></i>
              Trending
            </button>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Search Icon */}
            <button 
              onClick={onSearchIconClick}
              className="p-2 text-muted hover:text-text transition-all hover:bg-surface rounded-lg"
              title="Search"
            >
              <i className="fas fa-search text-base"></i>
            </button>

            {/* Theme Toggle */}
            <div className="scale-75 transform">
              <ThemeToggle />
            </div>
            
            {/* Login Button - Desktop */}
            <button 
              onClick={handleLoginClick} 
              className="hidden sm:flex bg-accent text-white text-xs py-1.5 px-3 rounded-lg font-semibold hover:bg-accent/90 transition-all items-center gap-1"
            >
              <i className="fas fa-sign-in-alt text-xs"></i>
              Login
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="mobile-menu-button p-2 text-muted hover:text-text transition-all hover:bg-surface rounded-lg sm:hidden"
              onClick={handleMobileMenuToggle}
              title="Menu"
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-base`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm sm:hidden"
          onClick={handleOverlayClick}
        />
      )}

      {/* Mobile Menu Panel */}
      <div 
        ref={menuRef}
        className={`
          fixed top-0 right-0 h-screen w-80 bg-background border-l border-border z-50
          transform transition-transform duration-300 ease-in-out sm:hidden
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border bg-background">
          <div className="flex-shrink-0 transition-all duration-300" style={{ height: '16px', width: '50px' }}>
            <div className={`w-full h-full flex items-center transition-all duration-300 scale-75 origin-left ${
              isLogoSliding ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}>
              <Logo />
            </div>
          </div>
          <button 
            onClick={closeMenu}
            className="p-2 text-muted hover:text-text transition-all hover:bg-surface rounded-lg"
          >
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain pb-32">
          {/* Quick Actions */}
          <div className="p-4 border-b border-border bg-background">
            <div className="flex gap-2 mb-3">
              <button 
                onClick={() => {
                  openModal('auth');
                  closeMenu();
                }}
                className="flex-1 bg-accent text-white text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1"
              >
                <i className="fas fa-user-plus text-xs"></i>
                Sign Up
              </button>
              <button 
                onClick={() => {
                  openModal('auth');
                  closeMenu();
                }}
                className="flex-1 bg-surface border border-border text-text text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1"
              >
                <i className="fas fa-sign-in-alt text-xs"></i>
                Login
              </button>
            </div>
          </div>

          {/* Navigation Sections */}
          {navigationSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="border-b border-border/30">
              <div className="p-3">
                <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item, itemIndex) => (
                    <button
                      key={itemIndex}
                      onClick={() => {
                        item.action();
                        closeMenu();
                      }}
                      className={`w-full flex items-center gap-3 p-2 rounded-lg transition-all text-left group ${
                        item.featured 
                          ? 'bg-accent/10 border border-accent/20 hover:bg-accent/20' 
                          : 'hover:bg-surface/50'
                      }`}
                    >
                      <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                        item.featured 
                          ? 'bg-accent text-white' 
                          : 'bg-surface text-accent'
                      }`}>
                        <i className={`${item.icon} text-sm`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-text text-sm font-medium truncate">{item.label}</span>
                          {item.badge && (
                            <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-xs font-bold">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-muted text-xs truncate">{item.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Search in Menu */}
          <div className="p-4 border-t border-border/30">
            <button 
              onClick={() => {
                onSearchIconClick();
                closeMenu();
              }}
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-surface hover:bg-surface/80 transition-all text-left border border-border"
            >
              <i className="fas fa-search text-accent"></i>
              <div>
                <span className="text-text text-sm font-medium">Search</span>
                <p className="text-muted text-xs">Find rankings, debates, and users</p>
              </div>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-background border-t border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text font-medium text-xs">Dark Mode</span>
            <div className="scale-75 transform">
              <ThemeToggle />
            </div>
          </div>
          <div className="text-center">
            <span className="text-muted text-xs">YOTop10 v1.0.0</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedHeader;
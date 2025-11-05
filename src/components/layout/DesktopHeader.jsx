// src/components/layout/DesktopHeader.jsx - IMPROVED VERSION
import React from 'react';
import { useModal } from '../../contexts/ModalContext';
import Logo from './Logo';
import { ThemeToggle } from '../shared';

const DesktopHeader = ({ currentUser, onSearchClick }) => {
  const { openModal } = useModal();

  const UserProfileSection = ({ user }) => (
    <button 
      onClick={() => window.showInappPreloader && window.showInappPreloader('/profile')}
      className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface transition-all group"
    >
      <div className="relative">
        <img 
          src={user.avatar} 
          alt={user.name}
          className="w-10 h-10 rounded-full border-2 border-accent/30 object-cover"
        />
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
      </div>
      <div className="text-left">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-text text-sm">{user.name}</span>
          {user.verified && (
            <i className="fas fa-check-circle text-blue-500 text-xs"></i>
          )}
        </div>
        <span className="text-xs text-muted">{user.username}</span>
      </div>
    </button>
  );

  const LoginSection = () => (
    <button 
      onClick={() => openModal('auth')}
      className="bg-accent text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-accent/90 transition-all flex items-center gap-2 hover:scale-105"
    >
      <i className="fas fa-sign-in-alt"></i>
      Login
    </button>
  );

  const handleNavigation = (tab) => {
    if (window.showInappPreloader) {
      window.showInappPreloader(`/feed?tab=${tab}`);
    }
  };

  const navigationItems = [
    { id: 'explore', icon: 'fas fa-compass', label: 'Explore' },
    { id: 'rankings', icon: 'fas fa-trophy', label: 'Rankings' },
    { id: 'arguments', icon: 'fas fa-comments', label: 'Arguments' },
    { id: 'trending', icon: 'fas fa-fire', label: 'Trending' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border h-16">
      <div className="flex items-center justify-between h-full px-6 max-w-7xl mx-auto">
        {/* Left Section - Logo */}
        <div className="flex-shrink-0">
          <Logo />
        </div>

        {/* Center Section - Navigation */}
        <nav className="flex items-center gap-6">
          {navigationItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-text hover:text-accent hover:bg-surface/50 transition-all font-medium text-sm group relative"
            >
              <i className={`${item.icon} text-xs`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-4">
          {/* Search Button */}
          <button 
            onClick={onSearchClick}
            className="p-2.5 text-muted hover:text-text transition-all hover:bg-surface rounded-lg"
            title="Search"
          >
            <i className="fas fa-search text-base"></i>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Create Button */}
          <button 
            onClick={() => openModal('auth')}
            className="flex items-center gap-2 px-4 py-2.5 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all hover:scale-105"
          >
            <i className="fas fa-plus"></i>
            <span>Create</span>
          </button>

          {/* User Profile or Login */}
          {currentUser ? (
            <UserProfileSection user={currentUser} />
          ) : (
            <LoginSection />
          )}
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
// src/components/landing/HeroSection.jsx
import React, { useState, useRef } from 'react';
import { useModal } from '../../contexts/ModalContext';
import { useNavigate } from 'react-router-dom';

const HeroSection = ({ onSearchIconClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { openModal } = useModal();
  const navigate = useNavigate();
  const preloaderTriggerRef = useRef(null);
  const searchInputRef = useRef(null);

  const handleGetStarted = () => {
    console.log('🚀 Start Journey button clicked');
    if (window.showInappPreloader) {
      window.showInappPreloader('/feed');
    } else {
      navigate('/feed');
    }
  };

  const handleSearchInputFocus = (e) => {
    e.preventDefault();
    // Open landing search modal when input is focused
    console.log('🔍 Search input focused, opening modal');
    onSearchIconClick(searchQuery);
  };

  const handleSearchButtonClick = (e) => {
    e.preventDefault();
    console.log('🔍 Search button clicked, opening modal');
    onSearchIconClick(searchQuery);
  };

  const handleSearchInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setIsSearchActive(query.length > 0);
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      console.log('🔍 Enter pressed, opening modal with query:', searchQuery);
      onSearchIconClick(searchQuery);
    }
  };

  const handleTrendingClick = (topic) => {
    console.log('🔍 Trending topic clicked:', topic);
    setSearchQuery(topic);
    setIsSearchActive(true);
    // Open search modal with the selected topic
    onSearchIconClick(topic);
  };

  const trendingTopics = [
    'Top 10 Movies 2024',
    'Best Smartphones',
    'Video Games Ranking',
    'Anime Series',
    'NBA Players',
    'TV Shows'
  ];

  const quickCategories = [
    { icon: '🎬', name: 'Movies', query: 'Top 10 Movies' },
    { icon: '💻', name: 'Tech', query: 'Best Tech' },
    { icon: '🎮', name: 'Gaming', query: 'Video Games' },
    { icon: '🎵', name: 'Music', query: 'Music Rankings' },
    { icon: '⚽', name: 'Sports', query: 'Sports Players' },
    { icon: '🍿', name: 'TV Shows', query: 'TV Series' }
  ];

  const stats = [
    { number: '10M+', label: 'Active Users' },
    { number: '50K+', label: 'Daily Rankings' },
    { number: '1M+', label: 'Daily Debates' },
    { number: '95%', label: 'Engagement' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hidden link to trigger preloader */}
      <a 
        ref={preloaderTriggerRef}
        href="/feed" 
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      <header className="hero pt-8">
        {/* EXACT YO! TITLE */}
        <h1 className="title text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-4 sm:mb-6">
          <span className="text-red-500">YO!</span>Welcome to <span className="text-red-500">YO!</span>Top10
        </h1>

        {/* EXACT SUBTITLE */}
        <p className="subtitle text-base sm:text-lg md:text-2xl mb-6 sm:mb-8 px-4">
          Explore any Top 10 list and join the <span className="text-red-500 font-semibold underline decoration-red-500 decoration-2 underline-offset-4">wildest Arguments</span> online!
        </p>

        {/* FIXED SEARCH INPUT - Only opens modal, doesn't do instant search */}
        <div className="search-wrap px-4">
          <div className="relative">
            <input 
              ref={searchInputRef}
              className="search-input w-full rounded-full py-3 sm:py-4 px-4 sm:px-6 transition-colors text-base sm:text-lg" 
              type="text" 
              placeholder='"Top 10 sneakers of 2025?"' 
              aria-label="Search rankings"
              value={searchQuery}
              onChange={handleSearchInputChange}
              onKeyPress={handleSearchKeyPress}
              onFocus={handleSearchInputFocus}
              readOnly // Make it read-only to prevent keyboard on mobile
            />
            <button 
              className={`search-button ${isSearchActive ? 'active' : ''}`} 
              aria-label="Search rankings"
              onClick={handleSearchButtonClick}
              type="button"
            >
              <svg fill="currentColor" height="1em" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* EXACT TRENDING SECTION */}
        <div className="trending-section mx-auto max-w-4xl mt-8">
          <div className="trending-header">
            <i className="fas fa-fire"></i>
            <span>TRENDING SEARCHES</span>
          </div>
          <div className="trending-topics">
            {trendingTopics.map((topic, index) => (
              <button 
                key={index}
                className="trending-topic"
                onClick={() => handleTrendingClick(topic)}
                type="button"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* EXACT QUOTE SECTION */}
        <div className="max-w-3xl mx-auto mt-6 sm:mt-8 mb-8 sm:mb-12 border-l-4 border-red-500 pl-4 sm:pl-8 text-left px-4">
          <p className="text-current text-sm sm:text-base md:text-lg italic leading-relaxed">
            Dive in, explore the weirdest rankings, compare your favorites, and see how the community votes.
          </p>
        </div>

        {/* START JOURNEY BUTTON */}
        <button 
          className="start-journey-btn cta bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white transition-all hover:scale-105 text-sm sm:text-base"
          onClick={handleGetStarted}
          type="button"
        >
          Start Journey
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </button>
      </header>

      {/* Quick Categories Section */}
      <div className="max-w-4xl mx-auto px-4 mb-16">
        <h3 className="text-2xl font-bold text-center text-text mb-8">Browse Popular Categories</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {quickCategories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleTrendingClick(category.query)}
              className="flex flex-col items-center gap-3 p-4 bg-surface rounded-2xl border border-border hover:border-red-500 transition-all hover:scale-105 group"
              type="button"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{category.icon}</span>
              <span className="text-text font-medium text-sm group-hover:text-red-500 transition-colors">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-surface/50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-text mb-8">Join Our Growing Community</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-2">{stat.number}</div>
                <div className="text-muted text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h3 className="text-3xl font-bold text-text mb-4">Ready to Rank Everything?</h3>
        <p className="text-muted text-lg mb-8">
          From movies to tech, sports to music - rank it all and join the debate!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="start-journey-btn bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 flex items-center gap-3"
            onClick={handleGetStarted}
            type="button"
          >
            <i className="fas fa-rocket"></i>
            Start Ranking Now
          </button>
          <button 
            className="bg-surface border-2 border-border hover:border-red-500 text-text px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 flex items-center gap-3"
            onClick={() => openModal('auth')}
            type="button"
          >
            <i className="fas fa-user-plus"></i>
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
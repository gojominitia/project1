// src/components/feed/CardSlider.jsx
import React, { useState, useRef } from 'react';
import { useModal } from '../../contexts/ModalContext';
import { featuredRankings } from '../../utils/dummyData';
import LikeButton from '../ui/LikeButton';

// Red sparkle SVG component for stats
const SparkleIcon = ({ liked, size = 16 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill={liked ? "#ef4444" : "none"} 
    stroke={liked ? "#ef4444" : "#6b7280"} 
    strokeWidth="2"
    className="transition-all duration-300"
  >
    <path d="M12 2L9 12l10 2-7 6 2-10-6-7z"/>
    <path d="M12 2l3 10 10-2-7 6-2-10 6-7z"/>
  </svg>
);

const CardSlider = () => {
  const [currentScroll, setCurrentScroll] = useState(0);
  const [likedCards, setLikedCards] = useState({});
  const sliderRef = useRef(null);
  const { openModal } = useModal();

  const scrollLeft = () => {
    if (sliderRef.current) {
      const newScroll = Math.max(0, currentScroll - 320);
      sliderRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
      setCurrentScroll(newScroll);
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
      const newScroll = Math.min(maxScroll, currentScroll + 320);
      sliderRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
      setCurrentScroll(newScroll);
    }
  };

  const canScrollLeft = currentScroll > 0;
  const canScrollRight = sliderRef.current && 
    currentScroll < (sliderRef.current.scrollWidth - sliderRef.current.clientWidth);

  const handleLike = async (cardId) => {
    if (!localStorage.getItem('user')) {
      openModal('auth');
      return;
    }

    try {
      setLikedCards(prev => ({
        ...prev,
        [cardId]: !prev[cardId]
      }));
    } catch (error) {
      console.error('Sparkle action failed:', error);
    }
  };

  const handleViewRanking = (ranking) => {
    if (!localStorage.getItem('user')) {
      openModal('auth');
      return;
    }
    window.location.href = `/ranking/${ranking.id}`;
  };

  const handleExploreAll = () => {
    if (!localStorage.getItem('user')) {
      openModal('auth');
      return;
    }
    window.location.href = '/explore/rankings';
  };

  return (
    <div className="bg-background border-b border-border/30 py-4">
      <div className="max-w-7xl mx-auto px-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <i className="fas fa-star text-blue-500 text-xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text">Featured Rankings</h2>
              <p className="text-muted text-sm">{featuredRankings.length} community rankings</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full border-2 transition-all ${
                canScrollLeft 
                  ? 'bg-background/50 border-border hover:bg-surface text-text hover:scale-110' 
                  : 'bg-background/20 border-border/30 text-muted cursor-not-allowed'
              }`}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={`p-3 rounded-full border-2 transition-all ${
                canScrollRight
                  ? 'bg-background/50 border-border hover:bg-surface text-text hover:scale-110' 
                  : 'bg-background/20 border-border/30 text-muted cursor-not-allowed'
              }`}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Cards Slider */}
        <div className="relative">
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth py-4 px-2"
            onScroll={(e) => setCurrentScroll(e.target.scrollLeft)}
          >
            {featuredRankings.map((card) => (
              <div 
                key={card.id}
                className="flex-shrink-0 w-80 bg-surface rounded-2xl border-2 border-border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer"
                onClick={() => handleViewRanking(card)}
              >
                {/* Image */}
                <div className="relative">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {card.trending && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 border-2 border-red-600">
                      <i className="fas fa-fire"></i>
                      TRENDING
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-black/80 text-white px-2 py-1 rounded-full text-xs border-2 border-white/20">
                    {card.items} items
                  </div>
                  
                  {/* Sparkle Button */}
                  <div className="absolute bottom-3 right-3">
                    <LikeButton
                      initialLiked={likedCards[card.id]}
                      likeCount={card.votes}
                      onLike={() => handleLike(card.id)}
                      onUnlike={() => handleLike(card.id)}
                      size="small"
                      showCount={false}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-background text-muted text-xs px-2 py-1 rounded border-2 border-border">
                      {card.category}
                    </span>
                    {card.verified && (
                      <i className="fas fa-check-circle text-blue-500 text-sm"></i>
                    )}
                  </div>

                  <h3 className="font-bold text-text text-lg mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>
                  
                  <p className="text-muted text-sm mb-3 line-clamp-2">
                    {card.description}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center border-2 border-accent/30">
                      <i className="fas fa-user text-accent text-xs"></i>
                    </div>
                    <span className="text-xs text-muted">{card.author}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <SparkleIcon liked={likedCards[card.id]} size={12} />
                        {card.votes.toLocaleString()}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <i className="fas fa-chart-bar"></i>
                        Ranking
                      </span>
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewRanking(card);
                      }}
                      className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent/90 transition-all hover:scale-105 border-2 border-accent/80"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center gap-1 mt-6">
            {[0, 1, 2, 3].map((dot) => (
              <div 
                key={dot}
                className={`w-2 h-2 rounded-full transition-all border-2 ${
                  Math.floor(currentScroll / 800) % 4 === dot 
                    ? 'bg-accent border-accent w-6' 
                    : 'bg-border border-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <button 
            onClick={handleExploreAll}
            className="bg-surface border-2 border-border text-text px-8 py-4 rounded-2xl font-semibold hover:bg-surface/80 transition-all hover:scale-105 flex items-center gap-3 mx-auto hover:border-accent"
          >
            <i className="fas fa-compass"></i>
            Explore All Rankings
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardSlider;
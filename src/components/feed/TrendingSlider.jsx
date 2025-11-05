// src/components/feed/TrendingSlider.jsx - RESPONSIVE FIX ONLY
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useModal } from '../../contexts/ModalContext';
import { trendingSlides } from '../../utils/dummyData';

const TrendingSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef(null);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Touch handling for mobile
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === trendingSlides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, trendingSlides.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex(currentIndex === trendingSlides.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, trendingSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex(currentIndex === 0 ? trendingSlides.length - 1 : currentIndex - 1);
  }, [currentIndex, trendingSlides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? '📈' : '📉';
  };

  const getEngagementColor = (engagement) => {
    if (engagement >= 90) return 'text-green-400';
    if (engagement >= 80) return 'text-yellow-400';
    return 'text-red-400';
  };

  const handleExploreTopic = (topic) => {
    window.location.href = `/explore/topic/${topic.id}`;
  };

  return (
    <div 
      className="relative bg-gradient-to-r from-surface/80 to-surface/60 backdrop-blur-sm border-b border-border/30 py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-accent/20 p-2 rounded-lg">
              <i className="fas fa-fire text-accent text-xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text">Trending Now</h2>
              <p className="text-muted text-sm">{trendingSlides.length} topics trending</p>
            </div>
          </div>
          
          {/* Desktop Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={prevSlide}
              className="p-3 rounded-full bg-background/50 border border-border hover:bg-surface transition-all hover:scale-110"
            >
              <i className="fas fa-chevron-left text-text text-lg"></i>
            </button>
            <button 
              onClick={nextSlide}
              className="p-3 rounded-full bg-background/50 border border-border hover:bg-surface transition-all hover:scale-110"
            >
              <i className="fas fa-chevron-right text-text text-lg"></i>
            </button>
          </div>
        </div>

        {/* Main Slider */}
        <div className="relative overflow-hidden rounded-2xl">
          <div 
            ref={sliderRef}
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {trendingSlides.map((topic, index) => (
              <div key={topic.id} className="w-full flex-shrink-0">
                {/* MOBILE VERSION - Stacked Layout */}
                <div className="block md:hidden">
                  <div className="bg-background/80 backdrop-blur-sm border border-border/30 rounded-2xl p-4 mx-2 h-[400px] flex flex-col">
                    {/* Image Section */}
                    <div className="relative h-40 mb-4">
                      <img 
                        src={topic.image} 
                        alt={topic.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute top-3 left-3 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                        <span>#{index + 1}</span>
                        <span className="w-1 h-1 bg-white rounded-full"></span>
                        <span>{topic.category}</span>
                      </div>
                      {topic.hot && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                          <i className="fas fa-fire"></i>
                          HOT
                        </div>
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-text mb-2 line-clamp-2">
                          {topic.title}
                        </h3>
                        <p className="text-text/80 text-sm mb-3 line-clamp-2">
                          {topic.description}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-center">
                          <div className={`text-base font-bold ${getEngagementColor(topic.engagement)}`}>
                            {topic.engagement}%
                          </div>
                          <div className="text-xs text-muted">Engagement</div>
                        </div>
                        <div className="text-center">
                          <div className="text-base font-bold text-text">
                            {topic.posts.toLocaleString()}
                          </div>
                          <div className="text-xs text-muted">Posts</div>
                        </div>
                        <div className="text-center">
                          <div className="text-base font-bold text-text">
                            {getTrendIcon(topic.trend)} {topic.growth}
                          </div>
                          <div className="text-xs text-muted">Growth</div>
                        </div>
                      </div>

                      <button 
                        onClick={() => handleExploreTopic(topic)}
                        className="w-full bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
                      >
                        <i className="fas fa-rocket"></i>
                        Explore Topic
                      </button>
                    </div>
                  </div>
                </div>

                {/* DESKTOP VERSION - Side by Side */}
                <div className="hidden md:block">
                  <div className="bg-background/80 backdrop-blur-sm border border-border/30 rounded-2xl p-6 mx-2">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      {/* Content */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl font-bold text-accent">#{index + 1}</span>
                          <div>
                            <h3 className="text-2xl font-bold text-text mb-2">{topic.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted">
                              <span className="bg-surface px-3 py-1 rounded-full border border-border">
                                {topic.category}
                              </span>
                              <span className="flex items-center gap-1">
                                {getTrendIcon(topic.trend)}
                                {topic.growth} this week
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-text/80 leading-relaxed">
                          {topic.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <div className={`text-2xl font-bold ${getEngagementColor(topic.engagement)}`}>
                              {topic.engagement}%
                            </div>
                            <div className="text-xs text-muted">Engagement</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-text">
                              {topic.posts.toLocaleString()}
                            </div>
                            <div className="text-xs text-muted">Posts</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-text">
                              {topic.author}
                            </div>
                            <div className="text-xs text-muted">Author</div>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {topic.tags.map((tag, tagIndex) => (
                            <span 
                              key={tagIndex}
                              className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm border border-accent/20"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <button 
                          onClick={() => handleExploreTopic(topic)}
                          className="bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/90 transition-all flex items-center gap-2 hover:scale-105"
                        >
                          <i className="fas fa-rocket"></i>
                          Explore Topic
                        </button>
                      </div>

                      {/* Visual */}
                      <div className="relative">
                        <div className="rounded-2xl overflow-hidden">
                          <img 
                            src={topic.image} 
                            alt={topic.title}
                            className="w-full h-64 object-cover"
                          />
                          {topic.hot && (
                            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                              <i className="fas fa-fire"></i>
                              HOT
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {trendingSlides.slice(0, 10).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex ? 'bg-accent' : 'bg-border hover:bg-accent/50'
              }`}
            />
          ))}
          {trendingSlides.length > 10 && (
            <span className="text-muted text-sm ml-2">
              +{trendingSlides.length - 10} more
            </span>
          )}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden text-center mt-4">
          <p className="text-muted text-sm flex items-center justify-center gap-2">
            <i className="fas fa-arrows-left-right"></i>
            Swipe to explore more trends
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrendingSlider;
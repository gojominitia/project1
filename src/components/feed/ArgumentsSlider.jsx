// src/components/feed/ArgumentsSlider.jsx
import React, { useState, useRef } from 'react';
import { useModal } from '../../contexts/ModalContext';
import { argumentsData } from '../../utils/dummyData';

const ArgumentsSlider = () => {
  const [currentScroll, setCurrentScroll] = useState(0);
  const [votedArguments, setVotedArguments] = useState({});
  const sliderRef = useRef(null);
  const { openModal } = useModal();

  const scrollLeft = () => {
    if (sliderRef.current) {
      const newScroll = Math.max(0, currentScroll - 350);
      sliderRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
      setCurrentScroll(newScroll);
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      const maxScroll = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
      const newScroll = Math.min(maxScroll, currentScroll + 350);
      sliderRef.current.scrollTo({ left: newScroll, behavior: 'smooth' });
      setCurrentScroll(newScroll);
    }
  };

  const handleVote = (argumentId, sideIndex, event) => {
    event.stopPropagation();
    if (!localStorage.getItem('user')) {
      openModal('auth');
      return;
    }

    setVotedArguments(prev => ({
      ...prev,
      [argumentId]: sideIndex
    }));
  };

  const handleViewArgument = (argument) => {
    window.location.href = `/argument/${argument.id}`;
  };

  return (
    <div className="bg-surface/30 border-b border-border/30 py-4">
      <div className="max-w-7xl mx-auto px-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/20 p-2 rounded-lg">
              <i className="fas fa-comments text-purple-500 text-xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text">Hot Debates</h2>
              <p className="text-muted text-sm">{argumentsData.length} active debates</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollLeft}
              className="p-3 rounded-full bg-background/50 border border-border hover:bg-surface text-text transition-all hover:scale-110"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={scrollRight}
              className="p-3 rounded-full bg-background/50 border border-border hover:bg-surface text-text transition-all hover:scale-110"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Arguments Slider */}
        <div className="relative">
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth py-4 px-2"
            onScroll={(e) => setCurrentScroll(e.target.scrollLeft)}
          >
            {argumentsData.map((argument) => (
              <div 
                key={argument.id}
                className="flex-shrink-0 w-96 bg-background rounded-2xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer"
                onClick={() => handleViewArgument(argument)}
              >
                {/* Image */}
                <div className="relative">
                  <img 
                    src={argument.image} 
                    alt={argument.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {argument.trending && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      🔥 TRENDING
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <img 
                      src={argument.user.avatar} 
                      alt={argument.user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-text text-sm">{argument.user.name}</span>
                        {argument.user.verified && (
                          <i className="fas fa-check-circle text-blue-500 text-xs"></i>
                        )}
                      </div>
                      <span className="text-muted text-xs">{argument.user.username}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-text text-lg mb-3 line-clamp-2 group-hover:text-purple-500 transition-colors">
                    {argument.title}
                  </h3>

                  <p className="text-muted text-sm mb-4 line-clamp-2">
                    {argument.description}
                  </p>

                  {/* Vote Progress */}
                  <div className="space-y-3 mb-4">
                    {argument.sides.map((side, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-text">{side.name}</span>
                          <span className="text-muted">{side.percentage}%</span>
                        </div>
                        <div className="w-full bg-surface rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${side.color} transition-all duration-500`}
                            style={{ width: `${side.percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted mt-1">
                          <span>{side.votes.toLocaleString()} votes</span>
                          <button 
                            onClick={(e) => handleVote(argument.id, index, e)}
                            className={`px-2 py-1 rounded text-xs ${
                              votedArguments[argument.id] === index 
                                ? 'bg-green-500 text-white' 
                                : 'bg-surface border border-border hover:bg-green-500/20'
                            }`}
                          >
                            {votedArguments[argument.id] === index ? 'Voted ✓' : 'Vote'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted border-t border-border pt-3">
                    <span>👥 {argument.stats.participants.toLocaleString()}</span>
                    <span>💬 {argument.stats.comments}</span>
                    <span>👁️ {argument.stats.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join Debate CTA */}
        <div className="text-center mt-8">
          <button 
            onClick={() => openModal('auth')}
            className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all hover:scale-105 flex items-center gap-3 mx-auto"
          >
            <i className="fas fa-plus"></i>
            Start Your Own Debate
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArgumentsSlider;
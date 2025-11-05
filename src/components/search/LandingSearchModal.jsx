// src/components/search/LandingSearchModal.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Modal } from '../ui';
import searchDummyData from '../../utils/searchDummyData';
import FullRankingPage from './FullRankingPage';

const LandingSearchModal = ({ isOpen, onClose, initialQuery = '' }) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedRanking, setSelectedRanking] = useState(null);
  const [positionResult, setPositionResult] = useState(null);
  const [activeView, setActiveView] = useState('search');
  const [isLoading, setIsLoading] = useState(false);
  const [viewHistory, setViewHistory] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const inputRef = useRef(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      console.log('🔍 Modal opening with query:', initialQuery);
      setSearchQuery(initialQuery);
      setSearchResults([]);
      setSelectedRanking(null);
      setPositionResult(null);
      setActiveView('search');
      setViewHistory(['search']);
      
      // Focus input after a small delay
      setTimeout(() => {
        if (inputRef.current && isOpen) {
          inputRef.current.focus();
        }
      }, 100);

      // Add escape key listener
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, initialQuery]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0';
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0';
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    console.log('🔍 Modal closing');
    onClose();
  }, [onClose]);

  const navigateToView = (view) => {
    setActiveView(view);
    setViewHistory(prev => [...prev, view]);
  };

  const navigateBack = () => {
    if (viewHistory.length > 1) {
      const newHistory = [...viewHistory];
      newHistory.pop();
      const previousView = newHistory[newHistory.length - 1];
      setViewHistory(newHistory);
      setActiveView(previousView);
      
      if (previousView === 'search') {
        setSelectedRanking(null);
        setPositionResult(null);
      } else if (previousView === 'ranking') {
        setPositionResult(null);
      }
    } else {
      handleClose();
    }
  };

  // Enhanced search function
  const performSearch = useCallback((query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const results = searchDummyData.searchRankings(query);
      
      // Enhanced position detection
      const positionKeywords = {
        '1st': 1, '2nd': 2, '3rd': 3, '4th': 4, '5th': 5, '6th': 6, '7th': 7, '8th': 8, '9th': 9, '10th': 10,
        'first': 1, 'second': 2, 'third': 3, 'fourth': 4, 'fifth': 5, 'sixth': 6, 'seventh': 7, 'eighth': 8, 'ninth': 9, 'tenth': 10,
        'number 1': 1, 'number 2': 2, 'number 3': 3, 'number 4': 4, 'number 5': 5, 'number 6': 6, 'number 7': 7, 'number 8': 8, 'number 9': 9, 'number 10': 10,
        'best': 1, 'top': 1
      };

      const foundPosition = Object.entries(positionKeywords).find(([keyword]) => 
        query.toLowerCase().includes(keyword)
      );

      if (foundPosition && results.length > 0) {
        const [_, position] = foundPosition;
        const ranking = results[0];
        const positionData = searchDummyData.findRankingByPosition(ranking.id, position.toString());
        
        if (positionData && positionData.position) {
          setPositionResult(positionData);
          navigateToView('position');
        } else {
          setSearchResults(results);
        }
      } else {
        setSearchResults(results);
      }
      
      setIsLoading(false);
    }, 500);
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    performSearch(query);
  };

  const handleRankingClick = (ranking) => {
    setSelectedRanking(ranking);
    navigateToView('ranking');
  };

  const handlePositionClick = (ranking, position) => {
    const positionData = searchDummyData.findRankingByPosition(ranking.id, position.toString());
    if (positionData) {
      setPositionResult(positionData);
      navigateToView('position');
    }
  };

  const handleViewFullRanking = (ranking) => {
    setSelectedRanking(ranking);
    navigateToView('full-ranking');
  };

  const handleSuggestedSearch = (query) => {
    setSearchQuery(query);
    performSearch(query);
  };

  // Render Search View
  const renderSearchView = () => (
    <div className="search-view h-full flex flex-col">
      <div className={`search-input-container sticky top-0 bg-background z-20 border-b border-border ${isMobile ? 'p-3' : 'p-4'}`}>
        <div className="relative max-w-2xl mx-auto">
          <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-muted text-lg"></i>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search rankings, positions (e.g., 'best player', '5th smartphone')..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={`w-full pl-12 pr-4 bg-surface border-2 border-border rounded-2xl focus:border-accent focus:outline-none transition-all ${
              isMobile ? 'py-3 text-base' : 'py-4 text-lg'
            }`}
          />
        </div>
      </div>

      <div className={`search-results-container flex-1 overflow-y-auto ${isMobile ? 'p-3' : 'p-4'}`}>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
            <p className="text-muted mt-4">Searching rankings...</p>
          </div>
        ) : searchQuery && searchResults.length > 0 ? (
          <div className={`mx-auto space-y-4 ${isMobile ? 'max-w-full' : 'max-w-4xl'}`}>
            <h3 className="text-lg font-semibold text-text">
              Found {searchResults.length} ranking{searchResults.length !== 1 ? 's' : ''}
            </h3>
            {searchResults.map((ranking) => (
              <div
                key={ranking.id}
                className="bg-surface border-2 border-border rounded-2xl p-4 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => handleRankingClick(ranking)}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <i className="fas fa-trophy text-accent"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text mb-2">{ranking.title}</h3>
                    <p className="text-muted mb-3 text-sm">{ranking.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted flex-wrap">
                      <span className="bg-background px-2 py-1 rounded">{ranking.category}</span>
                      <span>{ranking.totalVotes.toLocaleString()} votes</span>
                      <span>•</span>
                      <span>{ranking.totalPositions} positions</span>
                      <span>•</span>
                      <span>Updated {new Date(ranking.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-all flex-shrink-0">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : searchQuery ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <i className="fas fa-search text-6xl text-muted opacity-50 mb-4"></i>
            <h3 className="text-xl font-bold text-text mb-2">No rankings found</h3>
            <p className="text-muted mb-4">Try different keywords or browse trending topics</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {searchDummyData.getQuickSearches().slice(0, 6).map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedSearch(search)}
                  className="bg-surface border border-border px-3 py-2 rounded-full hover:bg-accent/10 hover:border-accent transition-all text-sm"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={`trending-section mx-auto ${isMobile ? 'max-w-full' : 'max-w-4xl'}`}>
            {/* Quick Searches */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-text mb-4">⚡ Quick Searches</h3>
              <div className="flex flex-wrap gap-2">
                {searchDummyData.getQuickSearches().map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedSearch(search)}
                    className="bg-surface border border-border px-4 py-2 rounded-full hover:bg-accent/10 hover:border-accent transition-all text-sm"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-text mb-4">🔥 Trending Rankings</h3>
              <div className="grid gap-4">
                {searchDummyData.getTrendingRankings().map((ranking) => (
                  <div
                    key={ranking.id}
                    className="bg-surface border-2 border-border rounded-xl p-4 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => handleRankingClick(ranking)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                        <i className="fas fa-trophy text-accent"></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-text">{ranking.title}</h4>
                        <p className="text-xs text-muted">{ranking.totalVotes.toLocaleString()} votes • Updated {new Date(ranking.updatedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text mb-4">📚 Browse Categories</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {searchDummyData.getCategories().map((category, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedSearch(category.name)}
                    className="bg-surface border-2 border-border rounded-xl p-4 text-center hover:border-accent transition-all hover:scale-105"
                  >
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <div className="font-medium text-text">{category.name}</div>
                    <div className="text-xs text-muted">{category.count} rankings</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render other views (same as before but with mobile responsive classes)
  const renderRankingView = () => (
    <div className="ranking-view h-full flex flex-col">
      <div className={`sticky top-0 bg-background z-10 border-b border-border ${isMobile ? 'p-3' : 'p-4'}`}>
        <button
          onClick={navigateBack}
          className="flex items-center gap-2 text-muted hover:text-text transition-colors mb-4"
        >
          <i className="fas fa-arrow-left"></i>
          {isMobile ? 'Back' : 'Back to search'}
        </button>
      </div>

      <div className={`flex-1 overflow-y-auto ${isMobile ? 'p-3' : 'p-4'}`}>
        {selectedRanking && (
          <div className={`mx-auto ${isMobile ? 'max-w-full' : 'max-w-4xl'}`}>
            <div className="ranking-header bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-6 mb-6">
              <h2 className="text-2xl font-bold text-text mb-2">{selectedRanking.title}</h2>
              <p className="text-muted mb-4">{selectedRanking.description}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="bg-accent/20 text-accent px-3 py-1 rounded-full">
                  {selectedRanking.category}
                </span>
                <span className="text-muted">{selectedRanking.totalVotes.toLocaleString()} votes</span>
                <span className="text-muted">By {selectedRanking.author}</span>
                <span className="text-muted">Updated {new Date(selectedRanking.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="positions-grid">
              <h3 className="text-lg font-semibold text-text mb-4">Top Positions</h3>
              <div className="space-y-3">
                {selectedRanking.positions.slice(0, 5).map((position) => (
                  <div
                    key={position.position}
                    className="bg-surface border-2 border-border rounded-xl p-4 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => handlePositionClick(selectedRanking, position.position)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                        #{position.position}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-text">{position.title}</h4>
                        <p className="text-sm text-muted line-clamp-2">{position.description}</p>
                        {position.why && (
                          <p className="text-xs text-accent mt-1">
                            <strong>Why:</strong> {position.why}
                          </p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-accent font-bold">{position.rating}/10</div>
                        <div className="text-xs text-muted">{position.votes} votes</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleViewFullRanking(selectedRanking)}
                className="w-full bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all mt-6"
              >
                View Full Ranking ({selectedRanking.totalPositions} positions)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render Position View with enhanced details
  const renderPositionView = () => (
    <div className="position-view h-full flex flex-col">
      <div className={`sticky top-0 bg-background z-10 border-b border-border ${isMobile ? 'p-3' : 'p-4'}`}>
        <button
          onClick={navigateBack}
          className="flex items-center gap-2 text-muted hover:text-text transition-colors"
        >
          <i className="fas fa-arrow-left"></i>
          {isMobile ? 'Back' : 'Back to ranking'}
        </button>
      </div>

      <div className={`flex-1 overflow-y-auto ${isMobile ? 'p-3' : 'p-4'}`}>
        {positionResult && (
          <div className={`mx-auto ${isMobile ? 'max-w-full' : 'max-w-4xl'}`}>
            <div className="position-detail bg-surface border-2 border-border rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                  #{positionResult.position.position}
                </div>
                <h2 className="text-2xl font-bold text-text mb-2">{positionResult.position.title}</h2>
                <p className="text-muted">in {positionResult.ranking.title}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text mb-3">📖 Description</h3>
                  <p className="text-muted leading-relaxed">{positionResult.position.description}</p>
                </div>

                {positionResult.position.why && (
                  <div>
                    <h3 className="font-semibold text-text mb-3">💡 Why It's Ranked Here</h3>
                    <p className="text-muted leading-relaxed bg-accent/5 p-4 rounded-lg border border-accent/20">
                      {positionResult.position.why}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background rounded-lg p-4 text-center border border-border">
                    <div className="text-accent font-bold text-xl">{positionResult.position.rating}/10</div>
                    <div className="text-xs text-muted">Rating</div>
                  </div>
                  <div className="bg-background rounded-lg p-4 text-center border border-border">
                    <div className="text-accent font-bold text-xl">{positionResult.position.votes.toLocaleString()}</div>
                    <div className="text-xs text-muted">Votes</div>
                  </div>
                </div>

                {positionResult.position.images && positionResult.position.images.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-text mb-3">🖼️ Images</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {positionResult.position.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${positionResult.position.title} ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg border-2 border-border"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {positionResult.position.stats && (
                  <div>
                    <h3 className="font-semibold text-text mb-3">📊 Stats</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {Object.entries(positionResult.position.stats).map(([key, value]) => (
                        <div key={key} className="bg-background rounded-lg p-3 text-center border border-border">
                          <div className="text-accent font-bold text-sm capitalize">{key}</div>
                          <div className="text-xs text-muted">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="text-sm text-muted text-center">
                  Ranking updated: {new Date(positionResult.ranking.updatedAt).toLocaleDateString()}
                </div>
              </div>

              <button
                onClick={() => handleViewFullRanking(positionResult.ranking)}
                className="w-full bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all mt-6"
              >
                View Full Ranking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose} 
      maxWidth={isMobile ? "max-w-full" : "max-w-full"}
      className={isMobile ? "h-screen" : "h-screen"}
      overlayClassName="bg-background/95 backdrop-blur-sm"
    >
      <div 
        className="search-modal-content h-full flex flex-col bg-background relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`search-header flex-shrink-0 flex justify-between items-center border-b border-border ${
          isMobile ? 'p-3' : 'p-4'
        }`}>
          <h3 className={`font-bold text-text ${isMobile ? 'text-lg' : 'text-xl'}`}>
            {activeView === 'search' && '🔍 Search Rankings'}
            {activeView === 'ranking' && '📊 Ranking Details'}
            {activeView === 'position' && '🎯 Position Details'}
            {activeView === 'full-ranking' && '🏆 Full Ranking'}
          </h3>
          <button 
            className="close-btn p-2 text-muted hover:text-text transition-colors rounded-lg hover:bg-background"
            onClick={handleClose}
            aria-label="Close search"
          >
            <i className={`fas fa-times ${isMobile ? 'text-lg' : 'text-xl'}`}></i>
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          {activeView === 'search' && renderSearchView()}
          {activeView === 'ranking' && renderRankingView()}
          {activeView === 'position' && renderPositionView()}
          {activeView === 'full-ranking' && selectedRanking && (
            <FullRankingPage 
              ranking={selectedRanking}
              onBack={navigateBack}
              onClose={handleClose}
              isMobile={isMobile}
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

export default LandingSearchModal;
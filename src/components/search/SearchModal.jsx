// src/components/search/SearchModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Modal } from '../ui';

const SearchModal = ({ isOpen, onClose, initialQuery = '' }) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState([]);
  const [suggestedSearches, setSuggestedSearches] = useState([]);
  const [relatedSearches, setRelatedSearches] = useState([]);
  const [activeFilters, setActiveFilters] = useState({
    contentType: 'all',
    timeRange: 'all',
    sortBy: 'relevance',
    engagement: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchStats, setSearchStats] = useState({ totalResults: 0, searchTime: 0 });
  const inputRef = useRef(null);

  // Filter options
  const filterOptions = {
    contentType: [
      { id: 'all', name: 'All Content', icon: 'fas fa-globe' },
      { id: 'rankings', name: '📊 Rankings', icon: 'fas fa-trophy' },
      { id: 'arguments', name: '💬 Arguments', icon: 'fas fa-comments' },
      { id: 'trending', name: '🔥 Trending', icon: 'fas fa-fire' },
      { id: 'featured', name: '⭐ Featured', icon: 'fas fa-star' }
    ],
    timeRange: [
      { id: 'all', name: 'All Time' },
      { id: 'today', name: 'Today' },
      { id: 'week', name: 'This Week' },
      { id: 'month', name: 'This Month' }
    ],
    sortBy: [
      { id: 'relevance', name: '🔍 Relevance' },
      { id: 'popular', name: '🔥 Popular' },
      { id: 'recent', name: '🕒 Recent' },
      { id: 'engagement', name: '💬 Most Engaged' }
    ],
    engagement: [
      { id: 'all', name: 'Any Engagement' },
      { id: 'high', name: '🔥 High Engagement' },
      { id: 'medium', name: '💫 Medium Engagement' },
      { id: 'low', name: '🌙 Low Engagement' }
    ]
  };

  // Mock data
  const mockSuggestions = [
    { query: 'Top 10 AI Tools 2024', category: 'Technology', count: '1.2k' },
    { query: 'Best Smartphones Under $500', category: 'Tech', count: '893' },
    { query: 'Marvel vs DC Universe', category: 'Entertainment', count: '756' },
    { query: 'Programming Languages Debate', category: 'Technology', count: '642' },
    { query: 'Anime Series Ranking 2024', category: 'Entertainment', count: '534' }
  ];

  const mockCategories = [
    { name: 'Technology', icon: '💻', count: '2.3k', color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
    { name: 'Entertainment', icon: '🎬', count: '1.8k', color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10' },
    { name: 'Gaming', icon: '🎮', count: '1.5k', color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10' },
    { name: 'Sports', icon: '🏀', count: '987', color: 'from-orange-500 to-red-500', bgColor: 'bg-orange-500/10' },
    { name: 'Music', icon: '🎵', count: '756', color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-500/10' },
    { name: 'Books', icon: '📚', count: '432', color: 'from-yellow-500 to-amber-500', bgColor: 'bg-yellow-500/10' }
  ];

  // External search options
  const externalSearchOptions = [
    {
      name: 'Google',
      icon: 'fab fa-google',
      url: (query) => `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      color: 'border-blue-500 hover:bg-blue-500 hover:text-white'
    },
    {
      name: 'Wikipedia',
      icon: 'fab fa-wikipedia-w',
      url: (query) => `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(query)}`,
      color: 'border-gray-500 hover:bg-gray-500 hover:text-white'
    },
    {
      name: 'YouTube',
      icon: 'fab fa-youtube',
      url: (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      color: 'border-red-500 hover:bg-red-500 hover:text-white'
    },
    {
      name: 'Amazon',
      icon: 'fab fa-amazon',
      url: (query) => `https://www.amazon.com/s?k=${encodeURIComponent(query)}`,
      color: 'border-orange-500 hover:bg-orange-500 hover:text-white'
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('yotop10_search_history');
    if (saved) {
      try {
        setSearchHistory(JSON.parse(saved).slice(0, 10));
      } catch (error) {
        console.warn('Failed to load search history:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current.focus();
        if (initialQuery) {
          setSearchQuery(initialQuery);
          handleSearch(initialQuery);
        } else {
          loadSuggestedSearches();
        }
      }, 100);
    }
  }, [isOpen, initialQuery]);

  const loadSuggestedSearches = () => {
    setSuggestedSearches(mockSuggestions);
    setRelatedSearches([]);
  };

  const addToSearchHistory = (query) => {
    if (!query.trim()) return;
    
    const updatedHistory = [
      { query, timestamp: Date.now(), type: 'search' },
      ...searchHistory.filter(item => item.query !== query)
    ].slice(0, 10);
    
    setSearchHistory(updatedHistory);
    localStorage.setItem('yotop10_search_history', JSON.stringify(updatedHistory));
  };

  const performSearch = async (query) => {
    if (!query.trim()) {
      loadSuggestedSearches();
      return;
    }

    setIsSearching(true);
    setSearchResults([]);
    setRelatedSearches([]);

    await new Promise(resolve => setTimeout(resolve, 800));

    const mockResults = generateMockResults(query, activeFilters);
    const related = generateRelatedSearches(query);
    
    setIsSearching(false);
    setSearchResults(mockResults);
    setRelatedSearches(related);
    setSearchStats({
      totalResults: mockResults.length,
      searchTime: 0.8
    });

    addToSearchHistory(query);
  };

  const generateMockResults = (query, filters) => {
    const baseResults = [
      {
        id: 1,
        title: `Top 10 ${query} of 2024`,
        description: `Explore the definitive ranking of ${query} based on community votes and expert opinions.`,
        type: 'ranking',
        category: 'Technology',
        engagement: 95,
        sparks: 1247,
        comments: 189,
        timestamp: Date.now() - 3600000,
        author: '@techguru',
        tags: ['trending', 'popular'],
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=150&h=150&fit=crop'
      },
      {
        id: 2,
        title: `${query} - The Great Debate`,
        description: `Join the heated discussion about ${query} and share your perspective with the community.`,
        type: 'argument',
        category: 'Entertainment',
        engagement: 87,
        sparks: 892,
        comments: 156,
        timestamp: Date.now() - 7200000,
        author: '@moviefan',
        tags: ['controversial', 'live'],
        image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=150&h=150&fit=crop'
      }
    ];

    let filteredResults = baseResults;

    if (filters.contentType !== 'all') {
      filteredResults = filteredResults.filter(result => result.type === filters.contentType);
    }

    if (filters.timeRange !== 'all') {
      const now = Date.now();
      const timeRanges = {
        today: 24 * 3600000,
        week: 7 * 24 * 3600000,
        month: 30 * 24 * 3600000
      };
      const range = timeRanges[filters.timeRange];
      filteredResults = filteredResults.filter(result => now - result.timestamp <= range);
    }

    if (filters.engagement !== 'all') {
      const engagementRanges = {
        high: [80, 100],
        medium: [50, 79],
        low: [0, 49]
      };
      const [min, max] = engagementRanges[filters.engagement];
      filteredResults = filteredResults.filter(result => 
        result.engagement >= min && result.engagement <= max
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'popular':
        filteredResults.sort((a, b) => b.sparks - a.sparks);
        break;
      case 'recent':
        filteredResults.sort((a, b) => b.timestamp - a.timestamp);
        break;
      case 'engagement':
        filteredResults.sort((a, b) => b.engagement - a.engagement);
        break;
      default:
        filteredResults.sort((a, b) => b.engagement - a.engagement);
    }

    return filteredResults;
  };

  const generateRelatedSearches = (query) => {
    return [
      `Best ${query}`,
      `${query} vs alternatives`,
      `How to choose ${query}`,
      `${query} reviews 2024`,
      `Top 10 ${query} brands`
    ];
  };

  const handleSearch = (query = searchQuery) => {
    performSearch(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const updateFilter = (filterType, value) => {
    const newFilters = {
      ...activeFilters,
      [filterType]: value
    };
    setActiveFilters(newFilters);
    
    // Re-search with new filters if there's an active query
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('yotop10_search_history');
  };

  const removeFromHistory = (queryToRemove) => {
    const updatedHistory = searchHistory.filter(item => item.query !== queryToRemove);
    setSearchHistory(updatedHistory);
    localStorage.setItem('yotop10_search_history', JSON.stringify(updatedHistory));
  };

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return new Date(timestamp).toLocaleDateString();
  };

  const getActiveFiltersCount = () => {
    return Object.values(activeFilters).filter(value => value !== 'all').length;
  };

  const clearAllFilters = () => {
    setActiveFilters({
      contentType: 'all',
      timeRange: 'all',
      sortBy: 'relevance',
      engagement: 'all'
    });
    
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  };

  const handleExternalSearch = (searchOption) => {
    const url = searchOption.url(searchQuery);
    window.open(url, '_blank');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-4xl">
      <div className="search-modal-content">
        {/* Header */}
        <div className="search-header">
          <h3>Search YoTop10</h3>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Search Input */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <input 
              ref={inputRef}
              type="text" 
              className="search-input" 
              placeholder="Search celebrities, athletes, politicians, entrepreneurs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="search-execute-btn" onClick={() => handleSearch()}>
              <i className="fas fa-chevron-right"></i>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          {/* Advanced Filters */}
          <div className="search-filters-section">
            <div className="filters-header">
              <button 
                className={`filters-toggle-btn ${showFilters ? 'active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <i className="fas fa-filter"></i>
                <span>Advanced Filters</span>
                {getActiveFiltersCount() > 0 && (
                  <span className="filter-count-badge">{getActiveFiltersCount()}</span>
                )}
                <i className={`fas fa-chevron-${showFilters ? 'up' : 'down'} transition-transform`}></i>
              </button>
              
              {getActiveFiltersCount() > 0 && (
                <button className="clear-filters-btn" onClick={clearAllFilters}>
                  <i className="fas fa-times"></i>
                  Clear All
                </button>
              )}
            </div>

            {showFilters && (
              <div className="filters-grid">
                {/* Content Type Filter */}
                <div className="filter-group">
                  <label className="filter-label">Content Type</label>
                  <div className="filter-options-grid">
                    {filterOptions.contentType.map(option => (
                      <button
                        key={option.id}
                        className={`filter-option-btn ${activeFilters.contentType === option.id ? 'active' : ''}`}
                        onClick={() => updateFilter('contentType', option.id)}
                      >
                        <i className={option.icon}></i>
                        <span>{option.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Range Filter */}
                <div className="filter-group">
                  <label className="filter-label">Time Range</label>
                  <div className="filter-options-row">
                    {filterOptions.timeRange.map(option => (
                      <button
                        key={option.id}
                        className={`filter-chip ${activeFilters.timeRange === option.id ? 'active' : ''}`}
                        onClick={() => updateFilter('timeRange', option.id)}
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort By Filter */}
                <div className="filter-group">
                  <label className="filter-label">Sort By</label>
                  <div className="filter-options-row">
                    {filterOptions.sortBy.map(option => (
                      <button
                        key={option.id}
                        className={`filter-chip ${activeFilters.sortBy === option.id ? 'active' : ''}`}
                        onClick={() => updateFilter('sortBy', option.id)}
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Engagement Filter */}
                <div className="filter-group">
                  <label className="filter-label">Engagement Level</label>
                  <div className="filter-options-row">
                    {filterOptions.engagement.map(option => (
                      <button
                        key={option.id}
                        className={`filter-chip ${activeFilters.engagement === option.id ? 'active' : ''}`}
                        onClick={() => updateFilter('engagement', option.id)}
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Search Results Area */}
          <div className="search-results">
            {/* Loading State */}
            {isSearching && (
              <div className="search-loading">
                <div className="loading-spinner">
                  <i className="fas fa-spinner fa-spin"></i>
                </div>
                <div className="loading-text">Searching YoTop10...</div>
              </div>
            )}

            {/* Search History */}
            {!isSearching && searchQuery.length === 0 && searchHistory.length > 0 && (
              <div className="search-history-section">
                <div className="section-header">
                  <h4>Recent Searches</h4>
                  <button className="clear-history-btn" onClick={clearSearchHistory}>
                    <i className="fas fa-trash"></i>
                    Clear All
                  </button>
                </div>
                <div className="history-grid">
                  {searchHistory.map((item, index) => (
                    <div 
                      key={index}
                      className="history-item-card"
                      onClick={() => {
                        setSearchQuery(item.query);
                        handleSearch(item.query);
                      }}
                    >
                      <div className="history-icon">
                        <i className="fas fa-history"></i>
                      </div>
                      <div className="history-content">
                        <div className="history-query">{item.query}</div>
                        <div className="history-time">{formatTimeAgo(item.timestamp)}</div>
                      </div>
                      <button 
                        className="remove-history-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromHistory(item.query);
                        }}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Searches */}
            {!isSearching && searchQuery.length === 0 && suggestedSearches.length > 0 && (
              <div className="suggested-searches-section">
                <div className="section-header">
                  <h4>🔥 Trending Searches</h4>
                </div>
                <div className="suggested-searches-grid">
                  {suggestedSearches.map((suggestion, index) => (
                    <button
                      key={index}
                      className="suggestion-card"
                      onClick={() => {
                        setSearchQuery(suggestion.query);
                        handleSearch(suggestion.query);
                      }}
                    >
                      <div className="suggestion-content">
                        <div className="suggestion-query">{suggestion.query}</div>
                        <div className="suggestion-meta">
                          <span className="suggestion-category">{suggestion.category}</span>
                          <span className="suggestion-count">{suggestion.count} searches</span>
                        </div>
                      </div>
                      <i className="fas fa-chevron-right suggestion-arrow"></i>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Browse Categories */}
            {!isSearching && searchQuery.length === 0 && (
              <div className="categories-section">
                <div className="section-header">
                  <h4>📚 Browse Categories</h4>
                </div>
                <div className="categories-grid">
                  {mockCategories.map((category, index) => (
                    <button
                      key={index}
                      className={`category-card ${category.bgColor}`}
                      onClick={() => {
                        setSearchQuery(category.name);
                        handleSearch(category.name);
                      }}
                    >
                      <div className="category-icon">{category.icon}</div>
                      <div className="category-content">
                        <div className="category-name">{category.name}</div>
                        <div className="category-count">{category.count} rankings</div>
                      </div>
                      <div className={`category-gradient ${category.color}`}></div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results */}
            {!isSearching && searchResults.length > 0 && (
              <div className="search-results-section">
                <div className="results-header">
                  <div className="results-stats">
                    {searchStats.totalResults} results found ({searchStats.searchTime}s)
                  </div>
                  <div className="active-filters">
                    {Object.entries(activeFilters).map(([key, value]) => {
                      if (value === 'all') return null;
                      const option = filterOptions[key]?.find(opt => opt.id === value);
                      return option ? (
                        <span key={key} className="active-filter-tag">
                          {option.name}
                          <button onClick={() => updateFilter(key, 'all')}>
                            <i className="fas fa-times"></i>
                          </button>
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>

                <div className="results-grid">
                  {searchResults.map(result => (
                    <div key={result.id} className="result-card">
                      <div className="result-image">
                        <img src={result.image} alt={result.title} />
                      </div>
                      <div className="result-content">
                        <div className="result-type-badge">{result.type}</div>
                        <h4 className="result-title">{result.title}</h4>
                        <p className="result-description">{result.description}</p>
                        <div className="result-meta">
                          <span className="result-author">{result.author}</span>
                          <span className="result-engagement">🔥 {result.engagement}% engagement</span>
                          <span className="result-sparks">⚡ {result.sparks} sparks</span>
                        </div>
                        <div className="result-tags">
                          {result.tags.map(tag => (
                            <span key={tag} className="result-tag">#{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Related Searches */}
                {relatedSearches.length > 0 && (
                  <div className="related-searches-section">
                    <h5>Related Searches</h5>
                    <div className="related-searches-chips">
                      {relatedSearches.map((related, index) => (
                        <button
                          key={index}
                          className="related-search-chip"
                          onClick={() => {
                            setSearchQuery(related);
                            handleSearch(related);
                          }}
                        >
                          {related}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* No Results State */}
            {!isSearching && searchQuery.length > 0 && searchResults.length === 0 && (
              <div className="no-results-section">
                <div className="no-results-content">
                  <div className="no-results-emoji">🔍</div>
                  <h4>No results found for "{searchQuery}"</h4>
                  <p>Try adjusting your search terms or filters</p>
                  
                  {/* External Search Options */}
                  <div className="external-search-section">
                    <h5>Search on other platforms:</h5>
                    <div className="external-search-grid">
                      {externalSearchOptions.map((option, index) => (
                        <button
                          key={index}
                          className={`external-search-btn ${option.color}`}
                          onClick={() => handleExternalSearch(option)}
                        >
                          <i className={option.icon}></i>
                          <span>Search on {option.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search Tips */}
                  <div className="search-tips">
                    <h5>Search Tips:</h5>
                    <ul>
                      <li>Try different keywords or synonyms</li>
                      <li>Check your spelling</li>
                      <li>Use more general terms</li>
                      <li>Try related categories</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default SearchModal;
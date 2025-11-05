// src/components/search/FullRankingPage.jsx
import React, { useState, useRef } from 'react';

const FullRankingPage = ({ ranking, onBack, onClose }) => {
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const contentRef = useRef(null);

  const handlePositionClick = (position) => {
    setSelectedPosition(position);
  };

  const handleCloseDetail = () => {
    setSelectedPosition(null);
  };

  const scrollToPosition = (positionNumber) => {
    const element = document.getElementById(`position-${positionNumber}`);
    if (element && contentRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const shareRanking = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: ranking.title,
          text: ranking.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Render Position Detail Modal
  const renderPositionDetail = () => {
    if (!selectedPosition) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-surface border-2 border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-surface border-b border-border p-4 flex justify-between items-center">
            <h3 className="text-lg font-bold text-text">Position #{selectedPosition.position}</h3>
            <button
              onClick={handleCloseDetail}
              className="p-2 text-muted hover:text-text transition-colors rounded-lg hover:bg-background"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
          
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                #{selectedPosition.position}
              </div>
              <h2 className="text-2xl font-bold text-text mb-2">{selectedPosition.title}</h2>
              <div className="flex items-center justify-center gap-4 text-sm text-muted">
                <span>Rating: {selectedPosition.rating}/10</span>
                <span>•</span>
                <span>{selectedPosition.votes} votes</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-text mb-2">Description</h4>
                <p className="text-muted leading-relaxed">{selectedPosition.description}</p>
              </div>

              {selectedPosition.image && (
                <div>
                  <h4 className="font-semibold text-text mb-2">Image</h4>
                  <img
                    src={selectedPosition.image}
                    alt={selectedPosition.title}
                    className="w-full h-64 object-cover rounded-lg border-2 border-border"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-4 bg-background rounded-lg border border-border">
                  <div className="text-accent font-bold text-lg">{selectedPosition.rating}/10</div>
                  <div className="text-xs text-muted">Overall Rating</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg border border-border">
                  <div className="text-accent font-bold text-lg">{selectedPosition.votes.toLocaleString()}</div>
                  <div className="text-xs text-muted">Total Votes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="full-ranking-page h-full flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-background z-20 border-b border-border">
        <div className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-muted hover:text-text transition-colors p-2 rounded-lg hover:bg-background"
            >
              <i className="fas fa-arrow-left"></i>
              Back
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-bold text-text truncate">{ranking.title}</h1>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted hover:text-text transition-colors rounded-lg hover:bg-background"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          {/* Ranking Stats */}
          <div className="flex items-center gap-4 text-sm text-muted flex-wrap">
            <span className="bg-accent/20 text-accent px-2 py-1 rounded">
              {ranking.category}
            </span>
            <span>By {ranking.author}</span>
            <span>•</span>
            <span>{ranking.totalVotes.toLocaleString()} votes</span>
            <span>•</span>
            <span>{ranking.totalPositions} positions</span>
            <span>•</span>
            <span>{new Date(ranking.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 pb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list' 
                  ? 'bg-accent text-white' 
                  : 'text-muted hover:text-text hover:bg-background'
              }`}
            >
              <i className="fas fa-list"></i>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid' 
                  ? 'bg-accent text-white' 
                  : 'text-muted hover:text-text hover:bg-background'
              }`}
            >
              <i className="fas fa-grid"></i>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={shareRanking}
              className="p-2 text-muted hover:text-text transition-colors rounded-lg hover:bg-background"
              title="Share ranking"
            >
              <i className="fas fa-share-alt"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex-1 overflow-y-auto p-4">
        <div className="max-w-6xl mx-auto">
          {/* Description */}
          <div className="bg-surface border-2 border-border rounded-xl p-6 mb-6">
            <h2 className="text-lg font-bold text-text mb-3">About This Ranking</h2>
            <p className="text-muted leading-relaxed">{ranking.description}</p>
          </div>

          {/* Quick Jump */}
          <div className="bg-surface border-2 border-border rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-text mb-3">🎯 Quick Jump</h3>
            <div className="flex flex-wrap gap-2">
              {ranking.positions.map((position) => (
                <button
                  key={position.position}
                  onClick={() => scrollToPosition(position.position)}
                  className="bg-background border border-border px-3 py-2 rounded-lg hover:bg-accent/10 hover:border-accent transition-all text-sm"
                >
                  #{position.position}
                </button>
              ))}
            </div>
          </div>

          {/* Positions */}
          <div className="positions-section">
            <h2 className="text-2xl font-bold text-text mb-6 text-center">
              🏆 Full Ranking
            </h2>

            {viewMode === 'list' ? (
              <div className="space-y-4">
                {ranking.positions.map((position) => (
                  <div
                    key={position.position}
                    id={`position-${position.position}`}
                    className="bg-surface border-2 border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => handlePositionClick(position)}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                        #{position.position}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-text mb-3">{position.title}</h3>
                        <p className="text-muted mb-4 leading-relaxed">{position.description}</p>
                        
                        <div className="flex items-center gap-6 text-sm">
                          <div className="flex items-center gap-2">
                            <i className="fas fa-star text-accent"></i>
                            <span className="font-semibold">{position.rating}/10</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <i className="fas fa-thumbs-up text-muted"></i>
                            <span>{position.votes.toLocaleString()} votes</span>
                          </div>
                        </div>
                      </div>

                      {position.image && (
                        <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 border-border group-hover:border-accent transition-colors">
                          <img
                            src={position.image}
                            alt={position.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {ranking.positions.map((position) => (
                  <div
                    key={position.position}
                    id={`position-${position.position}`}
                    className="bg-surface border-2 border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer group"
                    onClick={() => handlePositionClick(position)}
                  >
                    <div className="text-center mb-4">
                      <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3 group-hover:scale-110 transition-transform">
                        #{position.position}
                      </div>
                      <h3 className="text-lg font-bold text-text mb-2 line-clamp-2">{position.title}</h3>
                    </div>

                    {position.image && (
                      <div className="w-full h-40 rounded-lg overflow-hidden border-2 border-border group-hover:border-accent transition-colors mb-4">
                        <img
                          src={position.image}
                          alt={position.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <p className="text-muted text-sm mb-4 line-clamp-3">{position.description}</p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <i className="fas fa-star text-accent"></i>
                        <span className="font-semibold">{position.rating}/10</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <i className="fas fa-thumbs-up text-muted"></i>
                        <span>{position.votes.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Ranking Footer */}
          <div className="text-center mt-12 p-6 border-t border-border">
            <p className="text-muted mb-4">
              This ranking has received {ranking.totalVotes.toLocaleString()} total votes
            </p>
            <button
              onClick={shareRanking}
              className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-all font-semibold"
            >
              <i className="fas fa-share-alt mr-2"></i>
              Share This Ranking
            </button>
          </div>
        </div>
      </div>

      {/* Position Detail Modal */}
      {renderPositionDetail()}
    </div>
  );
};

export default FullRankingPage;
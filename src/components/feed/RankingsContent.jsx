// src/components/feed/RankingsContent.jsx
import React, { useState, useCallback } from 'react';
import { featuredRankings } from '../../utils/dummyData';
import InfiniteScrollFeed from './InfiniteScrollFeed';
import LikeButton from '../ui/LikeButton';

const RankingsContent = ({ currentUser, onViewRanking }) => {
  const [rankingsBatch, setRankingsBatch] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const loadMoreRankings = useCallback(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRankingsBatch(prev => prev + 1);
    
    if (rankingsBatch >= 4) {
      setHasMore(false);
    }
  }, [rankingsBatch]);

  // Simulate more rankings data
  const displayedRankings = [...featuredRankings, ...featuredRankings, ...featuredRankings]
    .slice(0, (rankingsBatch + 1) * 9);

  return (
    <div className="py-2">
      <div className="max-w-7xl mx-auto px-2">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-500/20 p-3 rounded-xl">
            <i className="fas fa-trophy text-blue-500 text-2xl"></i>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-text">Community Rankings</h1>
            <p className="text-muted">Discover and vote on the best rankings</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
          {['All', 'Movies', 'Technology', 'Gaming', 'Sports', 'Music'].map(category => (
            <button
              key={category}
              className="px-4 py-2 rounded-full bg-surface border border-border hover:bg-background transition-all whitespace-nowrap"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Rankings Grid */}
        <InfiniteScrollFeed
          loadMore={loadMoreRankings}
          hasMore={hasMore}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedRankings.map((ranking, index) => (
              <div 
                key={`${ranking.id}-${index}`}
                className="bg-surface rounded-2xl border-2 border-border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer"
                onClick={() => onViewRanking(ranking)}
              >
                {/* Image */}
                <div className="relative">
                  <img 
                    src={ranking.image} 
                    alt={ranking.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {ranking.trending && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 border-2 border-red-600">
                      <i className="fas fa-fire"></i>
                      TRENDING
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-black/80 text-white px-2 py-1 rounded-full text-xs border-2 border-white/20">
                    {ranking.items} items
                  </div>
                  
                  {/* Sparkle Button */}
                  <div className="absolute bottom-3 right-3">
                    <LikeButton
                      initialLiked={false}
                      likeCount={ranking.votes}
                      onLike={() => console.log('Like ranking:', ranking.id)}
                      onUnlike={() => console.log('Unlike ranking:', ranking.id)}
                      size="small"
                      showCount={false}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-background text-muted text-xs px-2 py-1 rounded border-2 border-border">
                      {ranking.category}
                    </span>
                    {ranking.verified && (
                      <i className="fas fa-check-circle text-blue-500 text-sm"></i>
                    )}
                  </div>

                  <h3 className="font-bold text-text text-lg mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                    {ranking.title}
                  </h3>
                  
                  <p className="text-muted text-sm mb-3 line-clamp-2">
                    {ranking.description}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center border-2 border-accent/30">
                      <i className="fas fa-user text-accent text-xs"></i>
                    </div>
                    <span className="text-xs text-muted">{ranking.author}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <i className="fas fa-sparkles text-yellow-500"></i>
                        {ranking.votes.toLocaleString()}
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
                        onViewRanking(ranking);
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
        </InfiniteScrollFeed>
      </div>
    </div>
  );
};

export default RankingsContent;
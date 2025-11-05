// src/components/feed/ArgumentsContent.jsx
import React, { useState, useCallback } from 'react';
import { argumentsData } from '../../utils/dummyData';
import InfiniteScrollFeed from './InfiniteScrollFeed';
import LikeButton from '../ui/LikeButton';

const ArgumentsContent = ({ currentUser, onViewArgument }) => {
  const [argumentsBatch, setArgumentsBatch] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [votedArguments, setVotedArguments] = useState({});

  const loadMoreArguments = useCallback(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    setArgumentsBatch(prev => prev + 1);
    
    if (argumentsBatch >= 4) {
      setHasMore(false);
    }
  }, [argumentsBatch]);

  const handleVote = (argumentId, sideIndex) => {
    if (!currentUser) return;
    
    setVotedArguments(prev => ({
      ...prev,
      [argumentId]: sideIndex
    }));
  };

  // Simulate more arguments data
  const displayedArguments = [...argumentsData, ...argumentsData, ...argumentsData]
    .slice(0, (argumentsBatch + 1) * 6);

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-purple-500/20 p-3 rounded-xl">
            <i className="fas fa-comments text-purple-500 text-2xl"></i>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-text">Hot Debates</h1>
            <p className="text-muted">Join the conversation and make your voice heard</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-4 mb-6 overflow-x-auto scrollbar-hide pb-2">
          {['Trending', 'Recent', 'Most Active', 'Controversial'].map(filter => (
            <button
              key={filter}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface text-text hover:bg-background transition-all whitespace-nowrap border border-border"
            >
              {filter === 'Trending' && '🔥'}
              {filter === 'Recent' && '🕒'}
              {filter === 'Most Active' && '💬'}
              {filter === 'Controversial' && '⚡'}
              <span className="text-sm font-medium">{filter}</span>
            </button>
          ))}
        </div>

        {/* Arguments List */}
        <InfiniteScrollFeed
          loadMore={loadMoreArguments}
          hasMore={hasMore}
        >
          <div className="space-y-6">
            {displayedArguments.map((argument, index) => (
              <div 
                key={`${argument.id}-${index}`}
                className="bg-surface rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3 p-6">
                  <img 
                    src={argument.user.avatar} 
                    alt={argument.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-text">{argument.user.name}</h3>
                      {argument.user.verified && (
                        <i className="fas fa-check-circle text-blue-500 text-sm"></i>
                      )}
                      <span className="text-muted text-sm">•</span>
                      <span className="text-muted text-sm">{argument.timestamp}</span>
                    </div>
                    <p className="text-muted text-sm">{argument.user.username}</p>
                  </div>
                </div>

                {/* Topic */}
                <div 
                  className="px-6 pb-4 cursor-pointer" 
                  onClick={() => onViewArgument(argument)}
                >
                  <h2 className="text-xl font-bold text-text mb-4 group-hover:text-purple-500 transition-colors">
                    {argument.title}
                  </h2>
                  <p className="text-text mb-6">{argument.description}</p>

                  {/* Vote Progress */}
                  <div className="space-y-4">
                    {argument.sides.map((side, sideIndex) => (
                      <div key={sideIndex}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium text-text">{side.name}</span>
                          <span className="text-muted">{side.percentage}%</span>
                        </div>
                        <div className="w-full bg-background rounded-full h-3 mb-2">
                          <div 
                            className={`h-3 rounded-full ${side.color} transition-all duration-500`}
                            style={{ width: `${side.percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted">{side.votes.toLocaleString()} votes</span>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVote(argument.id, sideIndex);
                            }}
                            className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                              votedArguments[argument.id] === sideIndex 
                                ? 'bg-green-500 text-white border border-green-500' 
                                : 'bg-surface text-gray-700 border border-gray-300 hover:bg-gray-100'
                            }`}
                            disabled={votedArguments[argument.id] !== undefined}
                          >
                            {votedArguments[argument.id] === sideIndex ? 'Voted ✓' : 'Vote'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {argument.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="bg-background text-muted text-xs px-2 py-1 rounded border">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="px-6 py-4 border-t border-border text-sm text-muted">
                  <div className="flex items-center gap-6">
                    <span>👥 {argument.stats.participants.toLocaleString()} participants</span>
                    <span>💬 {argument.stats.comments} comments</span>
                    <span>👁️ {argument.stats.views.toLocaleString()} views</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex border-t border-border">
                  <div className="flex-1 flex items-center justify-center p-3">
                    <LikeButton
                      initialLiked={false}
                      likeCount={0}
                      onLike={() => console.log('Like argument:', argument.id)}
                      onUnlike={() => console.log('Unlike argument:', argument.id)}
                      size="medium"
                      showCount={false}
                      className="w-full justify-center"
                    />
                  </div>
                  
                  <button className="flex-1 flex items-center justify-center gap-2 py-4 text-muted hover:text-blue-500 transition-all">
                    <i className="far fa-comment"></i>
                    <span className="font-medium">Comment</span>
                  </button>
                  
                  <button className="flex-1 flex items-center justify-center gap-2 py-4 text-muted hover:text-green-500 transition-all">
                    <i className="fas fa-share"></i>
                    <span className="font-medium">Share</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </InfiniteScrollFeed>
      </div>
    </div>
  );
};

export default ArgumentsContent;
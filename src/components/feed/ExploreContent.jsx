// src/components/feed/ExploreContent.jsx - FIXED VERSION
import React, { useState, useCallback } from 'react';
import TrendingSlider from './TrendingSlider';
import CardSlider from './CardSlider';
import ArgumentsSlider from './ArgumentsSlider';
import ForYouFeed from './ForYouFeed';
import InfiniteScrollFeed from './InfiniteScrollFeed';

const ExploreContent = ({ currentUser, onViewRanking, onViewArgument, onExploreTopic }) => {
  const [featuredBatch, setFeaturedBatch] = useState(0);
  const [debatesBatch, setDebatesBatch] = useState(0);
  const [forYouBatch, setForYouBatch] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const loadMoreContent = useCallback(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setFeaturedBatch(prev => prev + 1);
    setDebatesBatch(prev => prev + 1);
    setForYouBatch(prev => prev + 1);

    if (forYouBatch >= 4) {
      setHasMore(false);
    }
  }, [forYouBatch]);

  return (
    <div className="min-h-screen">
      <InfiniteScrollFeed
        loadMore={loadMoreContent}
        hasMore={hasMore}
      >
        <div className="space-y-0">
          {/* Trending Slider */}
          <TrendingSlider 
            onExploreTopic={onExploreTopic} 
            currentUser={currentUser} 
          />
          
          {/* Featured Rankings */}
          <CardSlider onViewRanking={onViewRanking} />
          
          {/* Hot Debates */}
          <ArgumentsSlider onViewArgument={onViewArgument} />
          
          {/* For You Feed */}
          <ForYouFeed 
            currentUser={currentUser}
            batch={forYouBatch}
            onViewRanking={onViewRanking}
            onViewArgument={onViewArgument}
          />
        </div>
      </InfiniteScrollFeed>
    </div>
  );
};

export default ExploreContent;
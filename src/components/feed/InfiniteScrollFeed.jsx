// src/components/feed/InfiniteScrollFeed.jsx
import React, { useState, useEffect, useCallback } from 'react';

const InfiniteScrollFeed = ({ 
  children, 
  loadMore, 
  hasMore = true, 
  loadingComponent,
  threshold = 100 
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleScroll = useCallback(() => {
    if (isLoading || !hasMore) return;

    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollTop + windowHeight >= documentHeight - threshold) {
      setIsLoading(true);
      loadMore().finally(() => setIsLoading(false));
    }
  }, [isLoading, hasMore, loadMore, threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="infinite-scroll-feed">
      {children}
      
      {isLoading && (
        loadingComponent || (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
          </div>
        )
      )}
      
      {!hasMore && (
        <div className="text-center py-8 text-muted text-sm">
          You've reached the end! 🎉
        </div>
      )}
    </div>
  );
};

export default InfiniteScrollFeed;
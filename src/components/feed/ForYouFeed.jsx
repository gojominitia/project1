// src/components/feed/ForYouFeed.jsx - PROPERLY RESPONSIVE
import React, { useState, useEffect } from 'react';
import { userPosts } from '../../utils/dummyData';
import LikeButton from '../ui/LikeButton';

const ForYouFeed = ({ currentUser, batch, onViewRanking, onViewArgument }) => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    
    const timer = setTimeout(() => {
      const newPosts = userPosts.slice(batch * 3, (batch + 1) * 3);
      setPosts(newPosts);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [batch]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-500/20 p-2 rounded-lg">
            <i className="fas fa-user-check text-purple-500 text-xl"></i>
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-text">For You</h2>
            <p className="text-muted text-sm">Loading recommendations...</p>
          </div>
        </div>

        {/* Skeleton Loaders */}
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-surface rounded-2xl border border-border overflow-hidden animate-pulse">
              <div className="p-4 md:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-border rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-border rounded w-1/3"></div>
                    <div className="h-3 bg-border rounded w-1/4"></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="h-5 bg-border rounded w-3/4"></div>
                  <div className="h-4 bg-border rounded w-full"></div>
                  <div className="h-4 bg-border rounded w-2/3"></div>
                </div>
                
                <div className="bg-background/50 rounded-xl p-4 mt-4 space-y-3">
                  {[1, 2, 3].map((rank) => (
                    <div key={rank} className="flex items-center gap-4">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-border rounded-full"></div>
                      <div className="h-4 bg-border rounded flex-1"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <div className="bg-purple-500/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <i className="fas fa-user-check text-purple-500 text-2xl"></i>
          </div>
          <h3 className="text-xl font-bold text-text mb-2">No more recommendations</h3>
          <p className="text-muted">Check back later for new personalized content</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-500/20 p-2 rounded-lg">
          <i className="fas fa-user-check text-purple-500 text-xl"></i>
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-text">For You</h2>
          <p className="text-muted text-sm">Personalized recommendations</p>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.map((post, index) => (
          <div 
            key={`${post.id}-${batch}-${index}`}
            className="bg-surface rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Post Header */}
            <div className="flex items-center gap-3 p-4 md:p-6">
              <img 
                src={post.user.avatar} 
                alt={post.user.name}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-text text-sm md:text-base truncate">
                    {post.user.name}
                  </h3>
                  {post.user.verified && (
                    <i className="fas fa-check-circle text-blue-500 text-sm flex-shrink-0"></i>
                  )}
                  <span className="text-muted text-xs md:text-sm hidden md:inline">•</span>
                  <span className="text-muted text-xs md:text-sm flex-shrink-0">
                    {post.timestamp}
                  </span>
                </div>
                <p className="text-muted text-xs md:text-sm truncate">{post.user.username}</p>
              </div>
            </div>

            {/* Post Content */}
            <div 
              className="px-4 md:px-6 pb-4 cursor-pointer" 
              onClick={() => onViewRanking(post)}
            >
              <h2 className="text-lg md:text-xl font-bold text-text mb-2 md:mb-3 line-clamp-2 hover:text-accent transition-colors">
                {post.content.title}
              </h2>
              <p className="text-text text-sm md:text-base mb-3 md:mb-4 line-clamp-3">
                {post.content.description}
              </p>
              
              {/* Ranking Preview */}
              <div className="bg-background/50 rounded-xl p-3 md:p-4 mb-3 md:mb-4">
                <div className="space-y-2 md:space-y-3">
                  {post.content.items.slice(0, 3).map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center gap-3 md:gap-4 group/item">
                      <span className="w-6 h-6 md:w-8 md:h-8 bg-accent text-white text-xs md:text-sm rounded-full flex items-center justify-center font-bold group-hover/item:bg-accent/80 transition-colors flex-shrink-0">
                        #{itemIndex + 1}
                      </span>
                      <span className="text-text text-sm md:text-base group-hover/item:text-accent transition-colors flex-1 truncate">
                        {item}
                      </span>
                    </div>
                  ))}
                  {post.content.items.length > 3 && (
                    <div className="text-center text-muted text-xs md:text-sm pt-1 md:pt-2">
                      ... and {post.content.items.length - 3} more items
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex border-t border-border">
              <div className="flex-1 flex items-center justify-center p-2 md:p-3">
                <LikeButton
                  initialLiked={false}
                  likeCount={post.stats.likes}
                  onLike={() => console.log('Like post:', post.id)}
                  onUnlike={() => console.log('Unlike post:', post.id)}
                  size="small"
                  showCount={true}
                  className="w-full justify-center text-xs md:text-sm"
                />
              </div>
              
              <button className="flex-1 flex items-center justify-center gap-1 md:gap-2 py-2 md:py-4 text-muted hover:text-blue-500 transition-all text-xs md:text-sm">
                <i className="far fa-comment text-xs md:text-base"></i>
                <span className="font-medium">Comment</span>
              </button>
              
              <button className="flex-1 flex items-center justify-center gap-1 md:gap-2 py-2 md:py-4 text-muted hover:text-green-500 transition-all text-xs md:text-sm">
                <i className="fas fa-share text-xs md:text-base"></i>
                <span className="font-medium">Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Indicator */}
      {posts.length > 0 && (
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-muted text-sm">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span>Scroll down for more recommendations</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForYouFeed;
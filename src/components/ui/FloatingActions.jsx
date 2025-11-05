// src/components/ui/FloatingActions.jsx
import React from 'react';
import LikeButton from './LikeButton';

const FloatingActions = ({ postId, onLike, initialLiked = false, likeCount = 0 }) => {
  return (
    <div className="floating-actions">
      <div className="flex flex-col items-center gap-3">
        <LikeButton
          initialLiked={initialLiked}
          likeCount={likeCount}
          onLike={onLike}
          size="large"
          className="shadow-2xl hover:shadow-3xl transition-all duration-300"
        />
        
        {/* Additional floating actions can be added here */}
        <button className="floating-btn bg-blue-500 text-white hover:bg-blue-600">
          <i className="fas fa-comment"></i>
        </button>
        
        <button className="floating-btn bg-green-500 text-white hover:bg-green-600">
          <i className="fas fa-share"></i>
        </button>
      </div>
    </div>
  );
};

export default FloatingActions;
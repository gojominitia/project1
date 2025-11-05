// src/components/ui/LikeButton.jsx
import React, { useState } from 'react';

const LikeButton = ({ 
  initialLiked = false, 
  likeCount = 0,
  onLike,
  onUnlike,
  size = 'medium',
  showCount = true,
  className = ''
}) => {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentCount, setCurrentCount] = useState(likeCount);

  const handleLikeClick = async (e) => {
    e.stopPropagation();
    
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    try {
      if (isLiked) {
        // Unsparkle
        setCurrentCount(prev => prev - 1);
        setIsLiked(false);
        if (onUnlike) await onUnlike();
      } else {
        // Sparkle
        setCurrentCount(prev => prev + 1);
        setIsLiked(true);
        if (onLike) await onLike();
      }
    } catch (error) {
      // Revert on error
      setCurrentCount(prev => isLiked ? prev + 1 : prev - 1);
      setIsLiked(!isLiked);
      console.error('Sparkle action failed:', error);
    } finally {
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const sizeClasses = {
    small: 'p-2 text-sm',
    medium: 'p-3 text-base',
    large: 'p-4 text-lg'
  };

  const countSizeClasses = {
    small: 'text-xs',
    medium: 'text-sm',
    large: 'text-base'
  };

  // Red sparkle SVG icons
  const SparkleIcon = ({ liked }) => (
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 24 24" 
      fill={liked ? "#ef4444" : "none"} 
      stroke={liked ? "#ef4444" : "#6b7280"} 
      strokeWidth="2"
      className={`transition-all duration-300 ${liked ? 'scale-110' : 'scale-100'}`}
    >
      <path d="M12 2L9 12l10 2-7 6 2-10-6-7z"/>
      <path d="M12 2l3 10 10-2-7 6-2-10 6-7z"/>
    </svg>
  );

  return (
    <button
      onClick={handleLikeClick}
      className={`
        like-btn flex items-center gap-2 rounded-full transition-all duration-300 border-2
        ${isLiked 
          ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100' 
          : 'bg-white border-gray-300 text-gray-600 hover:border-red-200 hover:bg-red-50'
        }
        ${sizeClasses[size]}
        ${isAnimating ? 'like-animation' : ''}
        ${className}
      `}
      disabled={isAnimating}
    >
      <SparkleIcon liked={isLiked} />
      
      {showCount && currentCount > 0 && (
        <span className={`font-medium transition-all duration-300 ${
          isLiked ? 'text-red-600' : 'text-gray-600'
        } ${countSizeClasses[size]}`}>
          {currentCount > 999 ? `${(currentCount / 1000).toFixed(1)}k` : currentCount}
        </span>
      )}
    </button>
  );
};

export default LikeButton;
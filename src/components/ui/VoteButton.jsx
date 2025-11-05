// src/components/ui/VoteButton.jsx
import React, { useState } from 'react';

const VoteButton = ({ 
  side = 'for', // 'for' or 'against'
  initialVoted = false,
  voteCount = 0,
  percentage = 0,
  onVote,
  disabled = false,
  showPercentage = true
}) => {
  const [isVoted, setIsVoted] = useState(initialVoted);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleVoteClick = async (e) => {
    e.stopPropagation();
    
    if (disabled || isAnimating) return;
    
    setIsAnimating(true);
    
    try {
      if (onVote) {
        await onVote(side);
      }
      setIsVoted(true);
    } catch (error) {
      console.error('Vote failed:', error);
    } finally {
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const getSideStyles = () => {
    const baseStyles = "vote-btn px-4 py-2 rounded-lg font-semibold transition-all duration-300 ";
    
    if (side === 'for') {
      return isVoted 
        ? `${baseStyles} bg-green-500 text-white border-2 border-green-500`
        : `${baseStyles} bg-green-100 text-green-700 border-2 border-green-300 hover:bg-green-200`;
    } else {
      return isVoted 
        ? `${baseStyles} bg-red-500 text-white border-2 border-red-500`
        : `${baseStyles} bg-red-100 text-red-700 border-2 border-red-300 hover:bg-red-200`;
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleVoteClick}
        className={`
          ${getSideStyles()}
          ${isAnimating ? 'vote-pulse' : ''}
          ${isVoted ? 'voted' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        disabled={disabled || isVoted}
      >
        {isVoted ? (
          <span className="flex items-center gap-2">
            <i className="fas fa-check"></i>
            Voted {side === 'for' ? 'For' : 'Against'}
          </span>
        ) : (
          <span>Vote {side === 'for' ? 'For' : 'Against'}</span>
        )}
      </button>
      
      {showPercentage && (
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{voteCount} votes</span>
          <span className="text-gray-400">•</span>
          <span>{percentage}%</span>
        </div>
      )}
    </div>
  );
};

export default VoteButton;
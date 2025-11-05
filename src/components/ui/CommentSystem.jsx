// src/components/ui/CommentSystem.jsx
import React, { useState, useRef } from 'react';

// Red sparkle SVG component
const SparkleIcon = ({ liked, size = 16 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill={liked ? "#ef4444" : "none"} 
    stroke={liked ? "#ef4444" : "#6b7280"} 
    strokeWidth="2"
    className="transition-all duration-300"
  >
    <path d="M12 2L9 12l10 2-7 6 2-10-6-7z"/>
    <path d="M12 2l3 10 10-2-7 6-2-10 6-7z"/>
  </svg>
);

const CommentSystem = ({ 
  postId, 
  initialComments = [],
  currentUser,
  onAddComment,
  onLikeComment,
  onReply
}) => {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const commentInputRef = useRef(null);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    try {
      const commentData = {
        id: Date.now(),
        user: currentUser,
        content: newComment,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        likes: 0,
        liked: false,
        replies: []
      };

      if (replyingTo) {
        setComments(prev => prev.map(comment => 
          comment.id === replyingTo 
            ? { ...comment, replies: [...comment.replies, commentData] }
            : comment
        ));
        setReplyingTo(null);
      } else {
        setComments(prev => [commentData, ...prev]);
      }

      if (onAddComment) {
        await onAddComment(postId, newComment, replyingTo);
      }

      setNewComment('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLikeComment = async (commentId, isReply = false) => {
    try {
      setComments(prev => prev.map(comment => {
        if (isReply) {
          return {
            ...comment,
            replies: comment.replies.map(reply =>
              reply.id === commentId
                ? { 
                    ...reply, 
                    likes: reply.liked ? reply.likes - 1 : reply.likes + 1,
                    liked: !reply.liked 
                  }
                : reply
            )
          };
        }
        
        return comment.id === commentId
          ? { 
              ...comment, 
              likes: comment.liked ? comment.likes - 1 : comment.likes + 1,
              liked: !comment.liked 
            }
          : comment;
      }));

      if (onLikeComment) {
        await onLikeComment(commentId, isReply);
      }
    } catch (error) {
      console.error('Failed to sparkle comment:', error);
    }
  };

  const CommentItem = ({ comment, isReply = false }) => (
    <div className={`bg-white rounded-lg p-4 ${isReply ? 'ml-8 border-l-2 border-gray-200' : 'border'}`}>
      <div className="flex items-start gap-3">
        <img 
          src={comment.user.avatar} 
          alt={comment.user.name}
          className="w-8 h-8 rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-gray-900">{comment.user.name}</span>
            {comment.user.verified && (
              <i className="fas fa-check-circle text-blue-500 text-sm"></i>
            )}
            <span className="text-gray-500 text-sm">•</span>
            <span className="text-gray-500 text-sm">{comment.timestamp}</span>
          </div>
          <p className="text-gray-800 mb-2">{comment.content}</p>
          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={() => handleLikeComment(comment.id, isReply)}
              className={`comment-sparkle-btn flex items-center gap-2 transition-all ${
                comment.liked ? 'liked' : 'unliked'
              }`}
            >
              <SparkleIcon liked={comment.liked} size={14} />
              <span className="text-xs font-medium">{comment.likes}</span>
            </button>
            {!isReply && (
              <button
                onClick={() => {
                  setReplyingTo(comment.id);
                  commentInputRef.current?.focus();
                }}
                className="text-gray-500 hover:text-blue-500 transition-colors text-xs font-medium border-2 border-gray-200 rounded-lg px-3 py-1 hover:border-blue-200 hover:bg-blue-50"
              >
                Reply
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="comment-system bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Comments ({comments.reduce((total, comment) => total + 1 + comment.replies.length, 0)})
      </h3>

      <form onSubmit={handleSubmitComment} className="mb-6">
        <div className="flex items-start gap-3">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name}
            className="w-10 h-10 rounded-full border-2 border-gray-300"
          />
          <div className="flex-1">
            <textarea
              ref={commentInputRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={replyingTo ? "Write a reply..." : "Add a comment..."}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="3"
            />
            <div className="flex justify-between items-center mt-2">
              {replyingTo && (
                <span className="text-sm text-gray-500">
                  Replying to comment
                  <button 
                    onClick={() => setReplyingTo(null)}
                    className="ml-2 text-blue-500 hover:text-blue-700 font-medium"
                  >
                    Cancel
                  </button>
                </span>
              )}
              <button
                type="submit"
                disabled={!newComment.trim() || isSubmitting}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all border-2 border-blue-500"
              >
                {isSubmitting ? 'Posting...' : replyingTo ? 'Reply' : 'Comment'}
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="space-y-3">
            <CommentItem comment={comment} />
            {comment.replies.length > 0 && (
              <div className="space-y-3">
                {comment.replies.map(reply => (
                  <CommentItem key={reply.id} comment={reply} isReply={true} />
                ))}
              </div>
            )}
          </div>
        ))}
        
        {comments.length === 0 && (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
            <i className="fas fa-comments text-4xl mb-3 opacity-50"></i>
            <p>No comments yet. Be the first to comment!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSystem;
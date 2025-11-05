// src/components/ui/ShareButton.jsx
import React, { useState } from 'react';

const ShareButton = ({ 
  url, 
  title, 
  text,
  size = 'medium',
  className = ''
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: title,
          text: text,
          url: url || window.location.href,
        });
      } else {
        // Fallback to copy to clipboard
        await navigator.clipboard.writeText(url || window.location.href);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        // Fallback to copy to clipboard if share fails
        await navigator.clipboard.writeText(url || window.location.href);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    }
  };

  const shareOptions = [
    {
      name: 'Copy Link',
      icon: 'fas fa-link',
      action: async () => {
        await navigator.clipboard.writeText(url || window.location.href);
        setIsCopied(true);
        setIsOpen(false);
        setTimeout(() => setIsCopied(false), 2000);
      }
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      action: () => {
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url || window.location.href)}`;
        window.open(twitterUrl, '_blank');
        setIsOpen(false);
      }
    },
    {
      name: 'Facebook',
      icon: 'fab fa-facebook',
      action: () => {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url || window.location.href)}`;
        window.open(facebookUrl, '_blank');
        setIsOpen(false);
      }
    },
    {
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      action: () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${url || window.location.href}`)}`;
        window.open(whatsappUrl, '_blank');
        setIsOpen(false);
      }
    }
  ];

  const sizeClasses = {
    small: 'p-2 text-sm',
    medium: 'p-3 text-base',
    large: 'p-4 text-lg'
  };

  return (
    <div className="relative">
      <button
        onClick={handleShare}
        className={`
          share-btn flex items-center gap-2 rounded-full transition-all duration-300
          bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700
          ${sizeClasses[size]}
          ${isCopied ? 'copied bg-green-50 text-green-600' : ''}
          ${className}
        `}
      >
        <i className={`${isCopied ? 'fas fa-check' : 'fas fa-share'}`}></i>
        <span>{isCopied ? 'Copied!' : 'Share'}</span>
      </button>

      {/* Share Options Dropdown */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-full mb-2 right-0 bg-white rounded-xl shadow-2xl border border-gray-200 p-2 z-50 min-w-48">
            {shareOptions.map((option, index) => (
              <button
                key={index}
                onClick={option.action}
                className="flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
              >
                <i className={`${option.icon} w-5 text-center text-gray-600`}></i>
                <span className="text-gray-800 font-medium">{option.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ShareButton;
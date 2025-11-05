// src/components/ui/Modal.jsx
import React, { useEffect, useRef } from 'react';

const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  className = '',
  maxWidth = 'max-w-420',
  closeOnBackdropClick = true
}) => {
  const modalRef = useRef();
  const backdropRef = useRef();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    const handleBackdropClick = (e) => {
      // Only close if clicking directly on the backdrop (not children)
      if (closeOnBackdropClick && e.target === backdropRef.current) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      backdropRef.current?.addEventListener('click', handleBackdropClick);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      backdropRef.current?.removeEventListener('click', handleBackdropClick);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, closeOnBackdropClick]);

  if (!isOpen) return null;

  return (
    <div 
      ref={backdropRef}
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
    >
      <div 
        ref={modalRef}
        className={`auth-modal ${maxWidth} ${className}`}
        onClick={(e) => e.stopPropagation()} // Prevent clicks from bubbling to backdrop
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
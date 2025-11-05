import React from 'react';

const AuthHeader = ({ title, subtitle, showBackButton = false, onBack, onClose }) => {
  return (
    <div className="modal-header">
      <div className="modal-header-buttons">
        {showBackButton && onBack && (
          <button className="back-btn" onClick={onBack} type="button">
            <i className="fas fa-arrow-left"></i>
          </button>
        )}
        
        {onClose && (
          <button className="close-btn" onClick={onClose} type="button">
            &times;
          </button>
        )}
      </div>
      
      <div className="modal-logo">
        <div className="modal-logo-container">
          <div className="logo-bars">
            <div className="logo-bar logo-bar-1">
              <span className="filler"></span>
            </div>
            <div className="logo-bar logo-bar-2">
              <span className="filler"></span>
            </div>
            <div className="logo-bar logo-bar-3">
              <span className="filler"></span>
            </div>
            <div className="logo-bar logo-bar-4">
              <span className="filler"></span>
            </div>
            <div className="logo-bar logo-bar-5">
              <span className="filler"></span>
            </div>
          </div>
        </div>
        <div className="modal-logo-text">
          <span style={{color: 'var(--accent)'}}>YO</span>
          <span className="text-current">Top10</span>
        </div>
      </div>
      
      <h2 className="modal-title">{title}</h2>
      <p className="modal-subtitle">{subtitle}</p>
    </div>
  );
};

export default AuthHeader;
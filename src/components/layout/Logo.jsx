import React from 'react';

const Logo = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="logo-container">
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
      <span className="text-2xl font-black tracking-tight">
        <span className="text-red-500">YO</span>
        <span className="text-current">Top10</span>
      </span>
    </div>
  );
};

export default Logo;
// src/pages/errors/ServerErrorPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import LandingHeader from '../../components/layout/headers/LandingHeader';

const ServerErrorPage = () => {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="flex items-center justify-center min-h-screen pt-20 pb-16">
        <div className="text-center max-w-2xl mx-auto px-4">
          {/* Animated 500 */}
          <div className="mb-8">
            <div className="text-9xl font-black bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-4">
              500
            </div>
            <div className="w-32 h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mx-auto mb-6"></div>
          </div>

          {/* Error Message */}
          <h1 className="text-4xl font-black text-text mb-6">
            Server Error
          </h1>
          
          <p className="text-xl text-muted mb-8 leading-relaxed">
            Something went wrong on our end. Our technical team has been notified and is working 
            to fix the issue. Please try again in a few moments.
          </p>

          {/* Error Details */}
          <div className="bg-red-500/10 border-2 border-red-500/20 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
              <h3 className="text-lg font-bold text-text">Technical Issue Detected</h3>
            </div>
            <p className="text-muted text-sm">
              Our servers are experiencing unexpected difficulties. This is usually temporary.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button 
              onClick={handleRetry}
              className="bg-accent text-white px-8 py-4 rounded-2xl font-bold hover:bg-accent/80 transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <i className="fas fa-redo"></i>
              Try Again
            </button>
            
            <Link 
              to="/"
              className="bg-surface border-2 border-border text-text px-8 py-4 rounded-2xl font-bold hover:bg-background transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <i className="fas fa-home"></i>
              Go Home
            </Link>
          </div>

          {/* Status Updates */}
          <div className="bg-surface/50 backdrop-blur-lg rounded-2xl border-2 border-border p-6">
            <h3 className="text-lg font-bold text-text mb-4">🛠️ System Status</h3>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted">Frontend: Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted">Backend: Investigating</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-muted">Database: Stable</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted">API: Degraded</span>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="mt-8 text-center">
            <p className="text-muted mb-2">If the problem persists, please contact our support team.</p>
            <Link 
              to="/about"
              className="text-accent font-bold hover:underline flex items-center gap-2 justify-center"
            >
              <i className="fas fa-headset"></i>
              Get Help from Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServerErrorPage;
// src/pages/errors/TooManyRequestsPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LandingHeader from '../../components/layout/headers/LandingHeader';

const TooManyRequestsPage = () => {
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleRetry = () => {
    if (countdown === 0) {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="flex items-center justify-center min-h-screen pt-20 pb-16">
        <div className="text-center max-w-2xl mx-auto px-4">
          {/* Animated 429 */}
          <div className="mb-8">
            <div className="text-9xl font-black bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent mb-4">
              429
            </div>
            <div className="w-32 h-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mx-auto mb-6"></div>
          </div>

          {/* Error Message */}
          <h1 className="text-4xl font-black text-text mb-6">
            Too Many Requests
          </h1>
          
          <p className="text-xl text-muted mb-8 leading-relaxed">
            You've sent too many requests in a short period. Please slow down and try again in a moment.
            This helps us maintain optimal performance for all users.
          </p>

          {/* Countdown Timer */}
          <div className="bg-yellow-500/10 border-2 border-yellow-500/20 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <i className="fas fa-clock text-yellow-500 text-2xl"></i>
              <h3 className="text-lg font-bold text-text">Retry Available In</h3>
            </div>
            <div className="text-4xl font-black text-yellow-500 mb-2">
              {countdown}s
            </div>
            <p className="text-muted text-sm">
              You can try again when the timer reaches zero
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button 
              onClick={handleRetry}
              disabled={countdown > 0}
              className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 ${
                countdown === 0 
                  ? 'bg-accent text-white hover:bg-accent/80 hover:scale-105' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <i className="fas fa-redo"></i>
              {countdown === 0 ? 'Try Again Now' : `Wait ${countdown}s`}
            </button>
            
            <Link 
              to="/"
              className="bg-surface border-2 border-border text-text px-8 py-4 rounded-2xl font-bold hover:bg-background transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <i className="fas fa-home"></i>
              Go Home
            </Link>
          </div>

          {/* Rate Limit Information */}
          <div className="bg-surface/50 backdrop-blur-lg rounded-2xl border-2 border-border p-6">
            <h3 className="text-lg font-bold text-text mb-4">📊 Rate Limit Information</h3>
            <div className="space-y-3 text-left text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted">Requests per minute:</span>
                <span className="font-semibold text-text">100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Cool-down period:</span>
                <span className="font-semibold text-text">60 seconds</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Current status:</span>
                <span className="font-semibold text-yellow-500">Rate Limited</span>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 text-center">
            <p className="text-muted mb-2">
              💡 Tip: Implement delays between requests if you're using automation tools.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TooManyRequestsPage;
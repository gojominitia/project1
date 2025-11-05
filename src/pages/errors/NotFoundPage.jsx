// src/pages/errors/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import LandingHeader from '../../components/layout/headers/LandingHeader';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="flex items-center justify-center min-h-screen pt-20 pb-16">
        <div className="text-center max-w-2xl mx-auto px-4">
          {/* Fixed 404 - Removed problematic classes */}
          <div className="mb-8">
            <div className="text-9xl font-black text-accent mb-4">
              404
            </div>
            <div className="w-32 h-2 bg-accent rounded-full mx-auto mb-6"></div>
          </div>

          {/* Error Message */}
          <h1 className="text-4xl font-black text-text mb-6">
            Page Not Found
          </h1>
          
          <p className="text-xl text-muted mb-8 leading-relaxed">
            Oops! The page you're looking for seems to have wandered off into the digital void. 
            It might have been moved, deleted, or never existed in the first place.
          </p>

          {/* Search Suggestion */}
          <div className="bg-surface border border-border rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold text-text mb-3">💡 Quick Tips</h3>
            <ul className="text-muted text-left space-y-2">
              <li className="flex items-center gap-2">
                <i className="fas fa-check text-accent text-sm"></i>
                Check the URL for typos
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-check text-accent text-sm"></i>
                Use the search function to find what you need
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-check text-accent text-sm"></i>
                Navigate back to our homepage
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/"
              className="bg-accent text-white px-8 py-4 rounded-2xl font-bold hover:bg-accent/80 transition-all duration-300 flex items-center gap-3"
            >
              <i className="fas fa-home"></i>
              Back to Homepage
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="bg-surface border border-border text-text px-8 py-4 rounded-2xl font-bold hover:bg-background transition-all duration-300 flex items-center gap-3"
            >
              <i className="fas fa-arrow-left"></i>
              Go Back
            </button>
          </div>

          {/* Additional Help */}
          <div className="mt-12 p-6 bg-accent/10 rounded-2xl border border-accent/20">
            <h3 className="text-lg font-bold text-text mb-3">Still Lost?</h3>
            <p className="text-muted mb-4">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <Link 
              to="/about"
              className="text-accent font-bold hover:underline flex items-center gap-2 justify-center"
            >
              <i className="fas fa-life-ring"></i>
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
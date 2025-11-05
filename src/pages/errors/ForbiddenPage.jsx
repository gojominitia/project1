// src/pages/errors/ForbiddenPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import LandingHeader from '../../components/layout/headers/LandingHeader';

const ForbiddenPage = () => {
  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="flex items-center justify-center min-h-screen pt-20 pb-16">
        <div className="text-center max-w-2xl mx-auto px-4">
          {/* Animated 403 */}
          <div className="mb-8">
            <div className="text-9xl font-black bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent mb-4">
              403
            </div>
            <div className="w-32 h-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full mx-auto mb-6"></div>
          </div>

          {/* Error Message */}
          <h1 className="text-4xl font-black text-text mb-6">
            Access Denied
          </h1>
          
          <p className="text-xl text-muted mb-8 leading-relaxed">
            You don't have permission to access this page. This area might require special 
            privileges or you might need to sign in with a different account.
          </p>

          {/* Security Notice */}
          <div className="bg-orange-500/10 border-2 border-orange-500/20 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <i className="fas fa-shield-alt text-orange-500 text-2xl"></i>
              <h3 className="text-lg font-bold text-text">Security Notice</h3>
            </div>
            <p className="text-muted text-sm">
              This is a protected area. If you believe this is an error, please contact support.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link 
              to="/"
              className="bg-accent text-white px-8 py-4 rounded-2xl font-bold hover:bg-accent/80 transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <i className="fas fa-home"></i>
              Go to Homepage
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="bg-surface border-2 border-border text-text px-8 py-4 rounded-2xl font-bold hover:bg-background transition-all duration-300 hover:scale-105 flex items-center gap-3"
            >
              <i className="fas fa-arrow-left"></i>
              Go Back
            </button>
          </div>

          {/* Authentication Options */}
          <div className="bg-surface/50 backdrop-blur-lg rounded-2xl border-2 border-border p-6">
            <h3 className="text-lg font-bold text-text mb-4">🔐 Access Options</h3>
            <div className="space-y-3 text-left">
              <Link to="/auth/login" className="block">
                <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background transition-colors">
                  <i className="fas fa-sign-in-alt text-accent"></i>
                  <div>
                    <div className="font-semibold text-text">Sign In</div>
                    <div className="text-sm text-muted">Access with your existing account</div>
                  </div>
                </div>
              </Link>
              
              <Link to="/auth/signup" className="block">
                <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background transition-colors">
                  <i className="fas fa-user-plus text-green-500"></i>
                  <div>
                    <div className="font-semibold text-text">Create Account</div>
                    <div className="text-sm text-muted">Join our community to get access</div>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Support Contact */}
          <div className="mt-8 text-center">
            <p className="text-muted mb-2">Need help with access? Contact our support team.</p>
            <Link 
              to="/about"
              className="text-accent font-bold hover:underline flex items-center gap-2 justify-center"
            >
              <i className="fas fa-envelope"></i>
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForbiddenPage;
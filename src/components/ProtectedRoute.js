import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ 
  children, 
  requireAuth = false, 
  requireEmail = false,
  requireGoogleUser = false,
  redirectTo = '/auth'
}) => {
  
  const isAuthenticated = localStorage.getItem('user') !== null;
  const hasEmailContext = sessionStorage.getItem('verificationEmail') || 
                         sessionStorage.getItem('resetEmail');
  const hasGoogleUser = sessionStorage.getItem('googleUser');

  // Use React.createElement instead of JSX to isolate the issue
  if (requireAuth && !isAuthenticated) {
    return React.createElement(Navigate, { to: redirectTo, replace: true });
  }

  if (requireEmail && !hasEmailContext) {
    return React.createElement(Navigate, { to: redirectTo, replace: true });
  }

  if (requireGoogleUser && !hasGoogleUser) {
    return React.createElement(Navigate, { to: redirectTo, replace: true });
  }

  return children;
};

export default ProtectedRoute;
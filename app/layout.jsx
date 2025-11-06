'use client';

import React, { useEffect } from 'react';
import { ThemeProvider, ModalProvider } from '../src/contexts';
import './globals.css';

// Component Imports
import {
  AuthModal,
  LoginModal,
  SignupModal,
  ForgotPasswordModal,
  VerifyEmailModal,
  ResetPasswordModal,
  CaptchaModal,
  GoogleDobModal
} from '../src/components/auth/modals';
import SearchModal from '../src/components/search/SearchModal';
import { InappPreloader } from '../src/components/preloaders';

// Page Title Hook
const usePageTitle = () => {
  useEffect(() => {
    // Extract current path from window.location
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      
      const titleMap = {
        // Main Pages
        '/': 'YOTop10 - Join the Community | Vote, Create Lists & Debate',
        '/feed': 'Your Feed - YOTop10',
        '/about': 'About Us - YOTop10',
        '/privacy': 'Privacy Policy - YOTop10',
        '/terms': 'Terms of Service - YOTop10',
        
        // Auth Pages
        '/auth': 'Join YOTop10 - Create Account or Login',
        '/auth/login': 'Login to YOTop10 - Access Your Account',
        '/auth/signup': 'Sign Up for YOTop10 - Create Your Account',
        '/auth/forgot-password': 'Reset Password - YOTop10',
        '/auth/verify-email': 'Verify Email - YOTop10',
        '/auth/reset-password': 'Set New Password - YOTop10',
        '/auth/google-dob': 'Complete Your Profile - YOTop10',
        '/auth/google/callback': 'Google Authentication - YOTop10',
        
        // Error Pages
        '/error/500': 'Server Error - YOTop10',
        '/error/403': 'Access Denied - YOTop10',
        '/error/429': 'Too Many Requests - YOTop10'
      };

      const title = titleMap[path] || 'YOTop10 - Join the Community';
      document.title = title;
    }
  }, []);
};

// Modal Content Component
const LayoutContent = ({ children }) => {
  const { useModal } = require('../src/contexts/ModalContext');
  const { activeModal, closeModal, modalData } = useModal();
  
  // Use the page title hook
  usePageTitle();

  return (
    <html lang="en">
      <body className="App">
        <InappPreloader />
        {children}

        {/* Global Modals */}
        <>
          <AuthModal />
          <LoginModal />
          <SignupModal />
          <ForgotPasswordModal />
          <VerifyEmailModal />
          <ResetPasswordModal />
          <CaptchaModal />
          <GoogleDobModal />
          <SearchModal
            isOpen={activeModal === 'search'}
            onClose={closeModal}
            initialQuery={modalData?.initialQuery || ''}
          />
        </>
      </body>
    </html>
  );
};

export default function RootLayout({ children }) {
  return (
    <ThemeProvider>
      <ModalProvider>
        <LayoutContent children={children} />
      </ModalProvider>
    </ThemeProvider>
  );
}
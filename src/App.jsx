// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, ModalProvider } from './contexts';
import { useModal } from './contexts/ModalContext';

// Page Imports
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/auth/AuthPage';
import GoogleCallback from './pages/GoogleCallback';
import FeedPage from './pages/FeedPage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

// Auth Page Imports
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import GoogleDobPage from './pages/auth/GoogleDobPage';

// Error Page Imports
import NotFoundPage from './pages/errors/NotFoundPage';
import ServerErrorPage from './pages/errors/ServerErrorPage';
import ForbiddenPage from './pages/errors/ForbiddenPage';
import TooManyRequestsPage from './pages/errors/TooManyRequestsPage';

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
} from './components/auth/modals';
import SearchModal from './components/search/SearchModal';
import { InappPreloader } from './components/preloaders';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

// CSS Imports
import './styles/globals.css';
import './styles/variables.css';
import './styles/themes.css';
import './styles/utilities.css';
import './styles/components/auth-modals.css';
import './styles/components/landing.css';
import './styles/components/search-modal.css';
import './styles/components/interaction.css';
import './styles/components/feed-animations.css';
import './styles/components/auth-page.css';

// Page Title Hook
const usePageTitle = () => {
  const location = useLocation();

  useEffect(() => {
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

    const title = titleMap[location.pathname] || 'YOTop10 - Join the Community';
    document.title = title;
  }, [location.pathname]);
};

const AppContent = () => {
  const { activeModal, closeModal, modalData } = useModal();
  
  // Use the page title hook
  usePageTitle();

  return (
    <div className="App">
      <InappPreloader />
      
      <Routes>
        {/* Main Pages */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/auth/google/callback" element={<GoogleCallback />} />
        <Route path="/feed" element={<FeedPage />} />
        
        {/* Auth Routes */}
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        
        {/* Protected Auth Routes */}
        <Route 
          path="/auth/verify-email" 
          element={
            <ProtectedRoute 
              requireAuth={false}
              requireEmail={true}
              redirectTo="/auth"
            >
              <VerifyEmailPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/auth/reset-password" 
          element={
            <ProtectedRoute 
              requireAuth={false}
              requireEmail={true}
              redirectTo="/auth/forgot-password"
            >
              <ResetPasswordPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/auth/google-dob" 
          element={
            <ProtectedRoute 
              requireAuth={false}
              requireGoogleUser={true}
              redirectTo="/auth"
            >
              <GoogleDobPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Informational Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        
        {/* Error Pages */}
        <Route path="/error/500" element={<ServerErrorPage />} />
        <Route path="/error/403" element={<ForbiddenPage />} />
        <Route path="/error/429" element={<TooManyRequestsPage />} />
        
        {/* 404 Catch-all */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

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
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ModalProvider>
          <AppContent />
        </ModalProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
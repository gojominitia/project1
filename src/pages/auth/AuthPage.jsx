// src/pages/auth/AuthPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  AuthModal,
  LoginModal,
  SignupModal,
  ForgotPasswordModal,
  VerifyEmailModal,
  ResetPasswordModal,
  CaptchaModal,
  GoogleDobModal
} from '../../components/auth/modals';



const AuthPage = () => {
  const location = useLocation();

  const renderModal = () => {
    const pathToModalMap = {
      '/auth': <AuthModal />,
      '/auth/login': <LoginModal />,
      '/auth/signup': <SignupModal />,
      '/auth/forgot-password': <ForgotPasswordModal />,
      '/auth/verify-email': <VerifyEmailModal />,
      '/auth/reset-password': <ResetPasswordModal />,
      '/auth/google-dob': <GoogleDobModal />
    };

    // Handle query parameter modals (like captcha)
    if (location.search.includes('view=captcha')) {
      return <CaptchaModal />;
    }

    return pathToModalMap[location.pathname] || <AuthModal />;
  };

  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          {renderModal()}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
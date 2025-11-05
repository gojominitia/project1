// src/pages/ForgotPasswordPage.jsx
import React from 'react';
import ForgotPasswordModal from '../../components/auth/modals/ForgotPasswordModal';

const ForgotPasswordPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <ForgotPasswordModal />
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;

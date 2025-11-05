// src/pages/auth/ResetPasswordPage.jsx
import React from 'react';
import ResetPasswordModal from '../../components/auth/modals/ResetPasswordModal';

const ResetPasswordPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <ResetPasswordModal />
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
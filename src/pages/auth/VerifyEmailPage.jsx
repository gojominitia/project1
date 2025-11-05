// src/pages/auth/VerifyEmailPage.jsx
import React from 'react';
import VerifyEmailModal from '../../components/auth/modals/VerifyEmailModal';

const VerifyEmailPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <VerifyEmailModal />
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
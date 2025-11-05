// src/pages/SignupPage.jsx
import React from 'react';
import SignupModal from '../../components/auth/modals/SignupModal';

const SignupPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <SignupModal />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

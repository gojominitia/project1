// src/pages/LoginPage.jsx
import React from 'react';
import LoginModal from '../../components/auth/modals/LoginModal';

const LoginPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <LoginModal />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

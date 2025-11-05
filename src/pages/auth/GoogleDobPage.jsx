// src/pages/auth/GoogleDobPage.jsx
import React from 'react';
import GoogleDobModal from '../../components/auth/modals/GoogleDobModal';

const GoogleDobPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <GoogleDobModal />
        </div>
      </div>
    </div>
  );
};

export default GoogleDobPage;
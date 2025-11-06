// Add 'use client' directive for Next.js App Router
'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';
import { PasswordField } from '../inputs';
import { useRouter } from 'next/navigation';

const ResetPasswordModal = () => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [isResetPasswordPage, setIsResetPasswordPage] = useState(false);

  const router = useRouter();

  // Client-side checks for SSR compatibility
  useEffect(() => {
    setIsResetPasswordPage(window.location.pathname === '/auth/reset-password');
  }, []);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    const email = sessionStorage.getItem('resetEmail');
    console.log('Reset password for:', email, 'with:', formData.newPassword);
    alert('Password reset successfully!');
    
    // Clear session storage and redirect
    sessionStorage.removeItem('verificationEmail');
    sessionStorage.removeItem('resetEmail');
    router.push('/auth/login');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const goBack = () => {
    router.push('/auth/verify-email');
  };

  if (!isResetPasswordPage) return null;

  return (
    <Modal isOpen={true} onClose={goBack}>
      <AuthHeader 
        title="Set New Password"
        subtitle={`Create new password for your account`}
        showBackButton={true}
        onBack={goBack}
        onClose={goBack}
      />
      
      <form onSubmit={handlePasswordSubmit}>
        <PasswordField
          label="New Password"
          id="newPassword"
          name="newPassword"
          placeholder="Enter new password"
          value={formData.newPassword}
          onChange={handleInputChange}
          showStrength={true}
          required
        />
        
        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">Confirm New Password</label>
          <div className="input-with-icon">
            <input 
              type="password" 
              id="confirmPassword"
              name="confirmPassword"
              className="form-input" 
              placeholder="Confirm your new password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required 
            />
          </div>
        </div>
        
        <button type="submit" className="form-submit">Reset Password</button>
      </form>
      
      <div className="modal-footer">
        Make sure your new password is strong and unique.
      </div>
    </Modal>
  );
};

export default ResetPasswordModal;
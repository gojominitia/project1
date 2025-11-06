// src/components/auth/modals/ForgotPasswordModal.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';
import { InputField } from '../inputs';
import { InappPreloader } from '../../preloaders';

const ForgotPasswordModal = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isForgotPasswordPage, setIsForgotPasswordPage] = useState(false);

  useEffect(() => {
    // Check if we're on the forgot password page (client-side only)
    if (typeof window !== 'undefined') {
      setIsForgotPasswordPage(window.location.pathname === '/auth/forgot-password');
    }
  }, []);

  const { navigateToAuth, isModalOpen } = useModal();
  const preloaderRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    navigateToAuth('/auth?view=captcha&action=reset_password');
  };

  const handleResetSubmission = async () => {
    setIsSubmitting(true);
    
    if (preloaderRef.current) {
      preloaderRef.current.startLoading();
    }

    try {
      sessionStorage.setItem('verificationEmail', email);
      sessionStorage.setItem('resetEmail', email);
      
      console.log('Reset password for:', email);
      
      setTimeout(() => {
        if (preloaderRef.current) {
          preloaderRef.current.setPercentage(50);
        }
      }, 800);

      setTimeout(() => {
        if (preloaderRef.current) {
          preloaderRef.current.setPercentage(100);
        }
        
        setTimeout(() => {
          setIsSubmitting(false);
          navigateToAuth('/auth/verify-email');
        }, 500);
      }, 1600);

    } catch (error) {
      console.error('Reset request failed:', error);
      setIsSubmitting(false);
      if (preloaderRef.current) {
        preloaderRef.current.completeLoading();
      }
      sessionStorage.removeItem('verificationEmail');
      sessionStorage.removeItem('resetEmail');
      alert('Failed to send reset link. Please try again.');
    }
  };

  const goBack = () => {
    navigateToAuth('/auth/login');
  };

  const openLogin = () => {
    navigateToAuth('/auth/login');
  };

  // FIX: Use consistent modal name - match what navigateToAuth uses
  const shouldShow = isForgotPasswordPage || isModalOpen('forgot-password'); // Changed to 'forgot-password'

  if (!shouldShow) return null;

  return (
    <>
      <InappPreloader ref={preloaderRef} />
      
      <Modal isOpen={true} onClose={goBack}>
        <AuthHeader 
          title="Reset Password"
          subtitle="Enter your email to receive a reset link"
          showBackButton={true}
          onBack={goBack}
          onClose={goBack}
        />
        
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            id="resetEmail"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
          />
          
          <button 
            type="submit" 
            className="form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending Reset Link...' : 'Send Reset Link'}
          </button>
        </form>
        
        <div className="modal-footer">
          Remember your password? <a href="#" onClick={openLogin}>Back to Login</a>
        </div>
      </Modal>
    </>
  );
};

export default ForgotPasswordModal;
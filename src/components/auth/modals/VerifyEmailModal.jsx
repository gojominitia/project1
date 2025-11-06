// Add 'use client' directive for Next.js App Router
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';
import { OtpInput } from '../inputs';
import { InappPreloader } from '../../preloaders';
import { useRouter } from 'next/navigation';

const VerifyEmailModal = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('signup');
  const [isVerifyEmailPage, setIsVerifyEmailPage] = useState(false);

  const { openModal } = useModal();
  const router = useRouter();
  const preloaderRef = useRef();

  // Client-side checks for SSR compatibility
  useEffect(() => {
    // Get email from session storage
    setEmail(sessionStorage.getItem('verificationEmail') || '');
    setPurpose(sessionStorage.getItem('resetEmail') ? 'resetPassword' : 'signup');
    setIsVerifyEmailPage(window.location.pathname === '/auth/verify-email');
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getTitle = () => {
    switch (purpose) {
      case 'resetPassword':
        return 'Verify Your Identity';
      case 'signup':
      default:
        return 'Verify Your Email';
    }
  };

  const getSubtitle = () => {
    const maskEmail = (email) => {
      if (!email) return '';
      const [localPart, domain] = email.split('@');
      if (localPart.length <= 2) return email;
      
      const maskedLocal = localPart[0] + '*'.repeat(localPart.length - 2) + localPart[localPart.length - 1];
      return `${maskedLocal}@${domain}`;
    };
    
    const maskedEmail = maskEmail(email);
    
    switch (purpose) {
      case 'resetPassword':
        return `Enter the 6-digit code sent to ${maskedEmail} to reset your password`;
      case 'signup':
      default:
        return `Enter the 6-digit code sent to ${maskedEmail} to complete your signup`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      alert('Please enter the complete 6-digit OTP');
      return;
    }

    openModal('captcha', { 
      onSuccess: () => handleVerificationSubmission(otpCode),
      action: 'verify_email'
    });
  };

  const handleVerificationSubmission = async (otpCode) => {
    setIsSubmitting(true);
    
    if (preloaderRef.current) {
      preloaderRef.current.startLoading();
    }

    try {
      console.log(`${purpose} OTP verification:`, otpCode);
      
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
          
          if (otpCode.length === 6) {
            switch (purpose) {
              case 'resetPassword':
                router.push('/auth/reset-password');
                break;
              case 'signup':
              default:
                alert('Email verified successfully! Your account has been created.');
                router.push('/auth');
                break;
            }
          }
        }, 500);
      }, 1600);

    } catch (error) {
      console.error('Verification failed:', error);
      setIsSubmitting(false);
      if (preloaderRef.current) {
        preloaderRef.current.completeLoading();
      }
      alert('Verification failed. Please try again.');
    }
  };

  const handleResendOtp = (e) => {
    e.preventDefault();
    
    openModal('captcha', { 
      onSuccess: () => {
        setTimeLeft(300);
        setOtp(['', '', '', '', '', '']);
        console.log(`Resend ${purpose} OTP to:`, email);
        alert('Verification code sent!');
      },
      action: 'resend_otp'
    });
  };

  const goBack = () => {
    switch (purpose) {
      case 'resetPassword':
        router.push('/auth/forgot-password');
        break;
      case 'signup':
      default:
        router.push('/auth/signup');
        break;
    }
  };

  if (!isVerifyEmailPage) return null;

  return (
    <>
      <InappPreloader ref={preloaderRef} />
      
      <Modal isOpen={true} onClose={goBack} maxWidth="max-w-420">
        <AuthHeader 
          title={getTitle()}
          subtitle={getSubtitle()}
          showBackButton={true}
          onBack={goBack}
          onClose={goBack}
        />
        
        <form onSubmit={handleSubmit}>
          <OtpInput 
            otp={otp} 
            setOtp={setOtp}
            disabled={isSubmitting}
          />
          
          <div className="otp-timer">
            Code expires in: <span>{formatTime(timeLeft)}</span>
          </div>
          
          <button 
            type="submit" 
            className="form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Verifying...' : purpose === 'resetPassword' ? 'Verify & Reset Password' : 'Verify & Create Account'}
          </button>
        </form>
        
        <div className="otp-resend">
          Didn't receive the code?{' '}
          <a href="#" onClick={handleResendOtp} style={{pointerEvents: isSubmitting ? 'none' : 'auto'}}>
            Resend
          </a>
        </div>
        
        <div className="modal-footer">
          {purpose === 'resetPassword' 
            ? 'This verifies your identity to reset your password.'
            : 'This verifies your email address for your new account.'}
        </div>
      </Modal>
    </>
  );
};

export default VerifyEmailModal;
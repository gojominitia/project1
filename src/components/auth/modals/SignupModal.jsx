// src/components/auth/modals/SignupModal.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';
import { InputField, PasswordField } from '../inputs';
import { InappPreloader } from '../../preloaders';

const SignupModal = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    birthMonth: '',
    birthDay: '',
    birthYear: ''
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignupPage, setIsSignupPage] = useState(false);

  useEffect(() => {
    // Check if we're on the signup page (client-side only)
    if (typeof window !== 'undefined') {
      setIsSignupPage(window.location.pathname === '/auth/signup');
    }
  }, []);

  const { navigateToAuth, closeModal, isModalOpen } = useModal();
  const preloaderRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (name === 'username' && value.length >= 3) {
      const available = !['admin', 'test', 'user'].includes(value.toLowerCase());
      setUsernameAvailable(available);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert('Please accept the terms and conditions');
      return;
    }

    navigateToAuth('/auth?view=captcha&action=signup');
  };

  const handleSignupSubmission = async () => {
    setIsSubmitting(true);
    
    if (preloaderRef.current) {
      preloaderRef.current.startLoading();
    }

    try {
      sessionStorage.setItem('verificationEmail', formData.email);
      
      console.log('Signup data:', formData);
      
      setTimeout(() => {
        if (preloaderRef.current) {
          preloaderRef.current.setPercentage(50);
        }
      }, 1000);

      setTimeout(() => {
        if (preloaderRef.current) {
          preloaderRef.current.setPercentage(100);
        }
        
        setTimeout(() => {
          setIsSubmitting(false);
          navigateToAuth('/auth/verify-email');
        }, 500);
      }, 2000);

    } catch (error) {
      console.error('Signup failed:', error);
      setIsSubmitting(false);
      if (preloaderRef.current) {
        preloaderRef.current.completeLoading();
      }
      sessionStorage.removeItem('verificationEmail');
      alert('Signup failed. Please try again.');
    }
  };

  const handleGoogleAuth = () => {
    navigateToAuth('/auth?view=captcha&action=google_auth');
  };

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    navigateToAuth('/auth/login');
  };

  const goBack = () => {
    navigateToAuth('/auth');
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);

  // Always render when this modal is active or we're on signup page
  const shouldShow = isSignupPage || isModalOpen('signup');

  if (!shouldShow) return null;

  return (
    <>
      <InappPreloader ref={preloaderRef} />
      
      <Modal isOpen={true} onClose={goBack} maxWidth="max-w-480">
        <AuthHeader 
          title="Join us now"
          subtitle="Create your account to start ranking and debating"
          showBackButton={true}
          onBack={goBack}
          onClose={goBack}
        />
        
        <div className="auth-buttons">
          <button 
            className="auth-btn google" 
            onClick={handleGoogleAuth}
            disabled={isSubmitting}
          >
            <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              <path fill="none" d="M0 0h48v48H0z"/>
            </svg>
            Continue with Google
          </button>
          
          <div className="divider">
            <span>or</span>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <InputField
            label="Full Name"
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          
          <InputField
            label="Username"
            id="username"
            name="username"
            type="text"
            placeholder="Choose a username"
            value={formData.username}
            onChange={handleChange}
            showAvailability={true}
            isAvailable={usernameAvailable}
            required
            disabled={isSubmitting}
          />
          
          <div className="form-group">
            <label className="form-label">Date of Birth</label>
            <div className="date-inputs">
              <select 
                id="birthMonth" 
                name="birthMonth"
                value={formData.birthMonth}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              >
                <option value="">Month</option>
                <option value="1">January</option>
                <option value="2">February</option>
                <option value="3">March</option>
                <option value="4">April</option>
                <option value="5">May</option>
                <option value="6">June</option>
                <option value="7">July</option>
                <option value="8">August</option>
                <option value="9">September</option>
                <option value="10">October</option>
                <option value="11">November</option>
                <option value="12">December</option>
              </select>
              <select 
                id="birthDay" 
                name="birthDay"
                value={formData.birthDay}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              >
                <option value="">Day</option>
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
              <select 
                id="birthYear" 
                name="birthYear"
                value={formData.birthYear}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              >
                <option value="">Year</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
          
          <InputField
            label="Email Address"
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
          
          <PasswordField
            label="Password"
            id="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            showStrength={true}
            disabled={isSubmitting}
          />
          
          <div className="checkbox-group">
            <div 
              className={`checkbox ${termsAccepted ? 'checked' : ''}`} 
              onClick={() => !isSubmitting && setTermsAccepted(!termsAccepted)}
              style={{ cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
            ></div>
            <label className="checkbox-label">
              I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="form-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="modal-footer">
          Already have an account? <a href="#" onClick={handleLogin}>Login</a>
        </div>
      </Modal>
    </>
  );
};

export default SignupModal;
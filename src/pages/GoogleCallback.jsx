import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../contexts/ModalContext';

const GoogleCallback = () => {
  const navigate = useNavigate();
  const { openModal } = useModal();
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // Extract the Google auth code from URL
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    
    if (code) {
      // Here you would send the code to your backend to get user info
      // For now, we'll simulate getting user data
      handleGoogleAuthSuccess(code);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleGoogleAuthSuccess = async (code) => {
    try {
      // Send code to your backend to get user info
      // const response = await fetch('/api/auth/google', { method: 'POST', body: JSON.stringify({ code }) });
      // const userData = await response.json();
      
      // Simulate getting user data
      const userData = {
        email: 'user@gmail.com', // This would come from Google
        name: 'John Doe'
      };
      
      setUserEmail(userData.email);
      
      // Store user data temporarily
      sessionStorage.setItem('googleUser', JSON.stringify(userData));
      
      // Open DOB modal
      openModal('googleDob');
      
    } catch (error) {
      console.error('Google auth failed:', error);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="loading-spinner mx-auto"></div>
        <p className="text-text mt-4">Completing Google authentication...</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
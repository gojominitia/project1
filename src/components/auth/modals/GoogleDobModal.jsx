// Add 'use client' directive for Next.js App Router
'use client';

import React, { useState, useEffect } from 'react';
import { useModal } from '../../../contexts/ModalContext';
import { Modal } from '../../ui';
import AuthHeader from '../AuthHeader';

const GoogleDobModal = () => {
  const [formData, setFormData] = useState({
    birthMonth: '',
    birthDay: '',
    birthYear: ''
  });
  const [userEmail, setUserEmail] = useState('');
  const [isClient, setIsClient] = useState(false);
  const [isAuthPage, setIsAuthPage] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  const { isModalOpen, closeModal } = useModal();

  // Client-side checks for SSR compatibility
  useEffect(() => {
    setIsClient(true);
    setIsAuthPage(window.location.pathname === '/auth');
  }, []);

  useEffect(() => {
    if (isClient) {
      setShouldShow(isModalOpen('googleDob') || (isAuthPage && window.location.search.includes('view=googleDob')));
    }
  }, [isClient, isAuthPage, isModalOpen]);

  useEffect(() => {
    const googleUser = sessionStorage.getItem('googleUser');
    if (googleUser) {
      const userData = JSON.parse(googleUser);
      setUserEmail(userData.email);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const googleUser = JSON.parse(sessionStorage.getItem('googleUser'));
    const userData = {
      ...googleUser,
      dateOfBirth: formData
    };
    
    localStorage.setItem('user', JSON.stringify(userData));
    sessionStorage.removeItem('googleUser');
    
    closeModal();
    window.location.href = '/feed';
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);

  if (!shouldShow) return null;

  return (
    <Modal isOpen={true} onClose={closeModal} maxWidth="max-w-420" className={isAuthPage ? 'auth-page-modal' : ''}>
      <AuthHeader 
        title="Complete Your Profile"
        subtitle={`Welcome, ${userEmail}`}
        showBackButton={false}
        onClose={closeModal}
      />
      
      <div className="text-center mb-6">
        <p className="text-muted">Please add your date of birth to continue</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Date of Birth</label>
          <div className="date-inputs">
            <select 
              name="birthMonth"
              value={formData.birthMonth}
              onChange={handleChange}
              required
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
              name="birthDay"
              value={formData.birthDay}
              onChange={handleChange}
              required
            >
              <option value="">Day</option>
              {days.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
            <select 
              name="birthYear"
              value={formData.birthYear}
              onChange={handleChange}
              required
            >
              <option value="">Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
        
        <button type="submit" className="form-submit">Complete Registration</button>
      </form>
      
      <div className="auth-footer">
        <p>Your date of birth helps us provide age-appropriate content.</p>
      </div>
    </Modal>
  );
};

export default GoogleDobModal;
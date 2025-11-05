import React, { useState } from 'react';

const PasswordField = ({ 
  label, 
  id, 
  name, 
  placeholder, 
  value, 
  onChange, 
  showStrength = false,
  showForgotPassword = false,
  onForgotPassword,
  className = ''
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);

  const calculateStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const getStrengthText = (strength) => {
    if (strength <= 25) return 'Weak password';
    if (strength <= 50) return 'Fair password';
    if (strength <= 75) return 'Good password';
    return 'Strong password';
  };

  const getStrengthClass = (strength) => {
    if (strength <= 25) return 'strength-weak';
    if (strength <= 50) return 'strength-fair';
    if (strength <= 75) return 'strength-good';
    return 'strength-strong';
  };

  const handlePasswordChange = (e) => {
    const newValue = e.target.value;
    onChange(e);
    
    if (showStrength) {
      const newStrength = calculateStrength(newValue);
      setStrength(newStrength);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`form-group ${className}`}>
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-with-icon">
        <input 
          type={showPassword ? "text" : "password"} 
          id={id}
          name={name}
          className="form-input" 
          placeholder={placeholder}
          value={value}
          onChange={handlePasswordChange}
          required 
        />
        <span className="input-icon" onClick={togglePasswordVisibility} style={{ cursor: 'pointer' }}>
          <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
        </span>
      </div>
      
      {showStrength && (
        <>
          <div className="password-strength">
            <div 
              className={`password-strength-bar ${getStrengthClass(strength)}`} 
              style={{ width: `${strength}%` }}
            ></div>
          </div>
          <div className="strength-text">{getStrengthText(strength)}</div>
        </>
      )}
      
      {showForgotPassword && (
        <div className="forgot-password">
          <a href="#" onClick={onForgotPassword}>Forgot password?</a>
        </div>
      )}
    </div>
  );
};

export default PasswordField;
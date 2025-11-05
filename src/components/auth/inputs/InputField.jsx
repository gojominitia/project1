import React, { useState, useEffect } from 'react';

const InputField = ({ 
  label, 
  id, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  showAvailability = false,
  isAvailable = null,
  required = false,
  className = ''
}) => {
  const [availability, setAvailability] = useState(null);

  useEffect(() => {
    if (showAvailability && value) {
      // Simulate username availability check
      const available = !['admin', 'test', 'user'].includes(value.toLowerCase());
      setAvailability(available);
    } else {
      setAvailability(null);
    }
  }, [value, showAvailability]);

  const getAvailabilityIcon = () => {
    if (!value || value.length < 3) {
      return 'fas fa-info-circle';
    }
    return availability ? 'fas fa-check-circle available' : 'fas fa-times-circle unavailable';
  };

  const getAvailabilityText = () => {
    if (!value) return null;
    if (value.length < 3) {
      return 'Username must be at least 3 characters';
    }
    return availability ? 'Username available' : 'Username not available';
  };

  return (
    <div className={`form-group ${className}`}>
      <label className="form-label" htmlFor={id}>{label}</label>
      <div className="input-with-icon">
        <input 
          type={type} 
          id={id}
          name={name}
          className="form-input" 
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
        {showAvailability && value && (
          <span className="input-icon">
            <i className={getAvailabilityIcon()}></i>
          </span>
        )}
      </div>
      
      {showAvailability && value && (
        <div className={`username-availability ${availability === true ? 'available' : availability === false ? 'unavailable' : ''}`}>
          <i className={getAvailabilityIcon()}></i>
          <span>{getAvailabilityText()}</span>
        </div>
      )}
    </div>
  );
};

export default InputField;
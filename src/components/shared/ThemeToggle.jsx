import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
      <i className={`theme-icon fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
    </div>
  );
};

export default ThemeToggle;
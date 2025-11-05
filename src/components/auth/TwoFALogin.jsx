import React, { useState } from 'react';
import authService from '../../utils/authService';

const TwoFALogin = ({ userId, onBack, onSuccess, onClose }) => {
  const [token, setToken] = useState('');
  const [backupCode, setBackupCode] = useState('');
  const [useBackup, setUseBackup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await authService.verify2FALogin(
        userId, 
        useBackup ? null : token, 
        useBackup ? backupCode : null
      );
      
      onSuccess(result);
      onClose();
    } catch (error) {
      setError(error.response?.data?.error || '2FA verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal">
      <div className="modal-header">
        <button type="button" className="back-btn" onClick={onBack}>
          ←
        </button>
        <h2 className="modal-title">Two-Factor Authentication</h2>
        <p className="modal-subtitle">
          {useBackup 
            ? 'Enter your backup code' 
            : 'Enter the 6-digit code from your authenticator app'
          }
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {!useBackup ? (
          <div className="form-group">
            <label className="form-label">Verification Code</label>
            <input
              type="text"
              className="form-input"
              placeholder="000000"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              maxLength={6}
              required
            />
          </div>
        ) : (
          <div className="form-group">
            <label className="form-label">Backup Code</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter backup code"
              value={backupCode}
              onChange={(e) => setBackupCode(e.target.value)}
              required
            />
          </div>
        )}

        <div className="form-group">
          <button
            type="button"
            className="text-sm text-accent hover:underline"
            onClick={() => setUseBackup(!useBackup)}
          >
            {useBackup ? 'Use authenticator app' : 'Use backup code'}
          </button>
        </div>

        <button 
          type="submit" 
          className="form-submit"
          disabled={loading}
        >
          {loading ? 'Verifying...' : 'Verify'}
        </button>

        {error && (
          <div className="error-message mt-4">{error}</div>
        )}
      </form>
    </div>
  );
};

export default TwoFALogin;
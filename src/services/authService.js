import api from './api.js';

class AuthService {
  async signup(userData) {
    return api.post('/auth/signup', userData);
  }

  async login(credentials) {
    return api.post('/auth/login', credentials);
  }

  async logout() {
    return api.post('/auth/logout');
  }

  async verifyEmail(email, otp) {
    return api.post('/auth/verify-email', { email, otp });
  }

  async resendVerification(email) {
    return api.post('/auth/resend-verification', { email });
  }

  async forgotPassword(email) {
    return api.post('/auth/forgot-password', { email });
  }

  async resetPassword(email, otp, newPassword) {
    return api.post('/auth/reset-password', { email, otp, newPassword });
  }

  async changePassword(currentPassword, newPassword) {
    return api.post('/auth/change-password', { currentPassword, newPassword });
  }

  async getMe() {
    return api.get('/auth/me');
  }

  async linkGoogleAccount(googleId) {
    return api.post('/auth/link-google', { googleId });
  }

  async unlinkGoogleAccount() {
    return api.post('/auth/unlink-google');
  }

  async completeGoogleProfile(dateOfBirth) {
    return api.post('/auth/complete-google-profile', { dateOfBirth });
  }
}

export default new AuthService();

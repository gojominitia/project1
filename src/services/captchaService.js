import api from './api.js';

class CaptchaService {
  async generateCaptcha() {
    return api.get('/captcha/generate');
  }

  async validateCaptcha(captchaToken, captchaSolution) {
    return api.post('/captcha/validate', { captchaToken, captchaSolution });
  }

  async getRecaptchaKey() {
    return api.get('/captcha/recaptcha-key');
  }

  async getDevToken() {
    return api.get('/captcha/development-token');
  }
}

export default new CaptchaService();

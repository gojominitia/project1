import api from './api.js';

class ProfileService {
  async getProfile() {
    return api.get('/profile/me');
  }

  async getPublicProfile(username) {
    return api.get(`/profile/public/${username}`);
  }

  async updateProfile(profileData) {
    return api.put('/profile/update', profileData);
  }

  async updateProfileImage(imageFile) {
    const formData = new FormData();
    formData.append('profileImage', imageFile);

    return api.patch('/profile/profile-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }

  async updateCoverImage(imageFile) {
    const formData = new FormData();
    formData.append('coverImage', imageFile);

    return api.patch('/profile/cover-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }

  async deleteProfileImage() {
    return api.delete('/profile/profile-image');
  }

  async deleteCoverImage() {
    return api.delete('/profile/cover-image');
  }

  async getIdols() {
    return api.get('/profile/idols');
  }

  async getStans() {
    return api.get('/profile/stans');
  }

  async addIdol(userId) {
    return api.post(`/profile/idols/${userId}`);
  }

  async removeIdol(userId) {
    return api.delete(`/profile/idols/${userId}`);
  }

  async getLikedPosts() {
    return api.get('/profile/liked-posts');
  }
}

export default new ProfileService();

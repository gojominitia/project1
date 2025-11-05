export const googleAuthConfig = {
  clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '644403053887-p1q59pchlmqqu9u7k6ru6shrlh5dhrou.apps.googleusercontent.com',
  redirectUri: `${window.location.origin}/auth/google/callback`,
  scope: 'profile email',
  responseType: 'code'
};

export const initiateGoogleAuth = () => {
  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${googleAuthConfig.clientId}&` +
    `redirect_uri=${encodeURIComponent(googleAuthConfig.redirectUri)}&` +
    `response_type=${googleAuthConfig.responseType}&` +
    `scope=${encodeURIComponent(googleAuthConfig.scope)}&` +
    `access_type=offline&` +
    `prompt=consent`;
  
  window.location.href = authUrl;
};

export const handleGoogleCallback = async (code) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/google/callback?code=${code}`, {
      method: 'GET',
      credentials: 'include'
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Google authentication failed');
    }
    
    return data;
  } catch (error) {
    console.error('Google auth callback error:', error);
    throw error;
  }
};

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to handle token expiration and automatic refreshing
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      const isAuthEndpoint = originalRequest.url && originalRequest.url.includes('/auth');
      if (isAuthEndpoint) {
        originalRequest._retry = true;
        try {
          await axios.post('/api/auth/refresh', {}, { withCredentials: true });
          return api(originalRequest);
        } catch (refreshError) {
          window.location.href = '/login?expired=true';
          return Promise.reject(refreshError);
        }
      }
      // Non-auth 401: do not logout, just reject
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export default api;

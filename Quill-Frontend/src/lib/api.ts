import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
});

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('quill_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token might be expired
      sessionStorage.removeItem('quill_token');
      // We can also dispatch an event or reload to clear state, but simple reload works
      if (typeof window !== 'undefined' && window.location.pathname !== '/auth') {
         window.location.href = '/auth';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

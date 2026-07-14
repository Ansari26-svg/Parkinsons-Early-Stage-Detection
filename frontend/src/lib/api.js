import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tve_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: if 401 Unauthorized occurs after server restart, auto-authenticate demo user and retry request cleanly
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry && !originalRequest.url.includes('/auth/login')) {
      originalRequest._retry = true;
      try {
        const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, {
          email: 'demo@tremorvision.org',
          password: 'demo123'
        });
        if (loginRes.data?.access_token) {
          localStorage.setItem('tve_token', loginRes.data.access_token);
          originalRequest.headers.Authorization = `Bearer ${loginRes.data.access_token}`;
          return axios(originalRequest);
        }
      } catch (authErr) {
        console.error('Auto demo login failed:', authErr);
      }
    }
    return Promise.reject(error);
  }
);

export default api;

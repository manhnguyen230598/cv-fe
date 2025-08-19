import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // hoặc sessionStorage
    const isAuthRequest = config.url.includes('/auth/login');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else if (!isAuthRequest) {
      // ⚠️ Nếu không có token và không phải login -> redirect
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);


axiosClient.interceptors.response.use(
  (response) => response.data?.data ?? response.data,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
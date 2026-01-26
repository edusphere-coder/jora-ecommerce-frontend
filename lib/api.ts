import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, try to refresh
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          // Implement refresh token logic here
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        } catch (refreshError) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// API functions
export const authAPI = {
  register: (data: any) => api.post('/api/auth/register', data),
  login: (data: any) => api.post('/api/auth/login', data),
};

export const productsAPI = {
  getAll: (params?: any) => api.get('/api/products', { params }),
  getBySlug: (slug: string) => api.get(`/api/products/${slug}`),
  create: (data: any) => api.post('/api/products', data),
  update: (id: string, data: any) => api.put(`/api/products/${id}`, data),
  delete: (id: string) => api.delete(`/api/products/${id}`),
};

export const cartAPI = {
  get: () => api.get('/api/cart'),
  add: (data: any) => api.post('/api/cart/add', data),
  update: (id: number, data: any) => api.put(`/api/cart/${id}`, data),
  remove: (id: number) => api.delete(`/api/cart/${id}`),
  clear: () => api.delete('/api/cart'),
};

export const ordersAPI = {
  create: (data: any) => api.post('/api/orders', data),
  getAll: () => api.get('/api/orders'),
  getById: (id: string) => api.get(`/api/orders/${id}`),
  cancel: (id: string) => api.post(`/api/orders/${id}/cancel`),
};

export const categoriesAPI = {
  getAll: () => api.get('/api/categories'),
  create: (data: any) => api.post('/api/categories', data),
};

export const b2bAPI = {
  register: (data: any) => api.post('/api/b2b/register', data),
  getProfile: () => api.get('/api/b2b/profile'),
};

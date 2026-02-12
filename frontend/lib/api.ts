import axios from 'axios';

type ApiPayload = Record<string, unknown>;
type ApiQueryParams = Record<string, string | number | boolean | undefined>;

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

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
    const token = localStorage.getItem('token');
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
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// API functions
export const authAPI = {
  register: (data: ApiPayload) => api.post('/api/auth/register', data),
  verifyEmail: (token: string) => api.post('/api/auth/verify', { token }),
  login: (data: ApiPayload) => api.post('/api/auth/login', data),
  getMe: () => api.get('/api/auth/me'),
  logout: () => api.post('/api/auth/logout'),
};

export const productsAPI = {
  getAll: (params?: ApiQueryParams) => api.get('/api/products', { params }),
  getBySlug: (slug: string) => api.get(`/api/products/${slug}`),
  create: (data: ApiPayload) => api.post('/api/products', data),
  update: (id: string, data: ApiPayload) => api.put(`/api/products/${id}`, data),
  delete: (id: string) => api.delete(`/api/products/${id}`),
};

export const cartAPI = {
  get: () => api.get('/api/cart'),
  add: (data: ApiPayload) => api.post('/api/cart/add', data),
  update: (id: string, data: ApiPayload) => api.put(`/api/cart/${id}`, data),
  remove: (id: string) => api.delete(`/api/cart/${id}`),
  clear: () => api.delete('/api/cart'),
};

export const ordersAPI = {
  create: (data: ApiPayload) => api.post('/api/orders/checkout', data),
  getAll: () => api.get('/api/orders'),
  getById: (id: string) => api.get(`/api/orders/${id}`),
  cancel: (id: string) => api.post(`/api/orders/${id}/cancel`),
};

export const categoriesAPI = {
  getAll: () => api.get('/api/categories'),
  create: (data: ApiPayload) => api.post('/api/categories', data),
};

export const b2bAPI = {
  register: (data: ApiPayload) => api.post('/api/b2b/register', data),
  getProfile: () => api.get('/api/b2b/profile'),
};

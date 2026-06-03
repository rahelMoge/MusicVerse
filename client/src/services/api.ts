import axios from 'axios';
import { MusicFilters } from '../types';

// API Base URL - In production, this would be the deployed backend URL
const API_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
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

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Optionally redirect to login
      if (window.location.pathname !== '/login') {
        // window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth Service
export const authService = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),

  register: (userData: { username: string; email: string; password: string }) =>
    api.post('/auth/register', userData),

  getProfile: () => api.get('/auth/profile'),

  updateProfile: (data: FormData) =>
    api.put('/auth/profile', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Music Service
export const musicService = {
  getAll: (params?: MusicFilters & { page?: number; limit?: number }) =>
    api.get('/music', { params }),

  getById: (id: string) => api.get(`/music/${id}`),

  getTrending: (limit: number = 10) =>
    api.get('/music/trending', { params: { limit } }),

  getLatest: (limit: number = 8) =>
    api.get('/music/latest', { params: { limit } }),

  search: (query: string) =>
    api.get('/music/search', { params: { q: query } }),

  // Genres
  getGenres: () => api.get('/genres'),

  getGenreById: (id: string) => api.get(`/genres/${id}`),

  // Artists
  getArtists: (params?: { page?: number; limit?: number; search?: string }) =>
    api.get('/artists', { params }),

  getArtistById: (id: string) => api.get(`/artists/${id}`),

  getArtistMusic: (artistId: string) =>
    api.get(`/artists/${artistId}/music`),
};

// Favorites Service
export const favoritesService = {
  getAll: () => api.get('/favorites'),

  add: (musicId: string) => api.post(`/favorites/${musicId}`),

  remove: (musicId: string) => api.delete(`/favorites/${musicId}`),

  check: (musicId: string) => api.get(`/favorites/check/${musicId}`),
};

// Notifications Service
export const notificationsService = {
  getAll: (params?: { unreadOnly?: boolean; page?: number }) =>
    api.get('/notifications', { params }),

  markAsRead: (id: string) => api.put(`/notifications/${id}/read`),

  markAllAsRead: () => api.put('/notifications/read-all'),

  delete: (id: string) => api.delete(`/notifications/${id}`),
};

// Analytics Service
export const analyticsService = {
  getPlatform: (year?: number) =>
    api.get('/analytics/platform', { params: { year } }),

  getMusic: (id: string) => api.get(`/analytics/music/${id}`),

  getGenre: (genreId: string) => api.get(`/analytics/genre/${genreId}`),

  getProduction: (genreName: string) =>
    api.get(`/analytics/production/${genreName}`),
};

// Admin Service
export const adminService = {
  // Music
  createMusic: (data: FormData) =>
    api.post('/admin/music', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  updateMusic: (id: string, data: FormData) =>
    api.put(`/admin/music/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  deleteMusic: (id: string) => api.delete(`/admin/music/${id}`),

  // Artists
  createArtist: (data: FormData) =>
    api.post('/admin/artists', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  updateArtist: (id: string, data: FormData) =>
    api.put(`/admin/artists/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  deleteArtist: (id: string) => api.delete(`/admin/artists/${id}`),

  // Genres
  createGenre: (data: { name: string; color: string; description?: string }) =>
    api.post('/admin/genres', data),

  updateGenre: (id: string, data: { name: string; color: string; description?: string }) =>
    api.put(`/admin/genres/${id}`, data),

  deleteGenre: (id: string) => api.delete(`/admin/genres/${id}`),

  // Users
  getUsers: (params?: { page?: number; limit?: number }) =>
    api.get('/admin/users', { params }),

  updateUserRole: (id: string, role: 'user' | 'admin') =>
    api.put(`/admin/users/${id}/role`, { role }),

  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  // Stats
  getStats: () => api.get('/admin/stats'),
};

export default api;

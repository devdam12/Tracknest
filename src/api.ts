import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://tracknestbackend.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
});

let memoryToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  memoryToken = token;
};

api.interceptors.request.use((config) => {
  if (memoryToken) {
    config.headers.Authorization = `Bearer ${memoryToken}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;

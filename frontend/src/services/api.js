import axios from 'axios';

// 🚀 1. Set the baseURL to match your Express mount path precisely
const API_BASE_URL = 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically attaches the user's token to every outgoing request
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  // If your backend returns the token directly in the login response
  const token = user?.token; 

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.error("No token found to attach to request!");
  }
  return config;
},
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
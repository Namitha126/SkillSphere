import api from './api';

/**
 * Handle user registration
 * @param {Object} userData - Contains name, email, password, etc.
 */
const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    
    if (response.data && (response.data.success || response.data.token)) {
      // Matches your api.js interceptor's target lookup key 'user'
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      console.error("🔴 BACKEND REJECTION DETAILS:", error.response.data);
    } else {
      console.error("🔴 Registration Network Error:", error.message);
    }
    throw error; 
  }
};

/**
 * Handle user login authentication
 * @param {Object} credentials - Contains email and password
 */
const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    
    if (response.data && (response.data.success || response.data.token)) {
      // Matches your api.js interceptor's target lookup key 'user'
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      console.error("🔴 BACKEND LOGIN REJECTION DETAILS:", error.response.data);
    } else {
      console.error("🔴 Login Network Error:", error.message);
    }
    throw error;
  }
};

/**
 * Clear application authentication data from storage
 */
const logout = () => {
  localStorage.removeItem('user');
};

/**
 * Fetch current user profile metadata
 */
const getProfile = async () => {
  try {
    const response = await api.get('/auth/profile');
    return response.data;
  } catch (error) {
    console.error("🔴 Profile Retrieval Error:", error.response?.data || error.message);
    throw error;
  }
};

const authService = {
  register,
  login,
  logout,
  getProfile,
};

export default authService;
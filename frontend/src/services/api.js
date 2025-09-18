import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api/v1', // Backend URL
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true // Important for CORS with credentials
});

// Add a request interceptor to include the auth token
API.interceptors.request.use(
  async config => {
    try {
      // Get token from storage if available
      const token = localStorage.getItem('userToken');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    } catch (error) {
      console.log('Error setting auth token: ', error);
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

export default API;

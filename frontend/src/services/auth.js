import API from './api';

export const register = async (userData) => {
  try {
    console.log('Sending registration request with data:', userData);
    const response = await API.post('/auth/register', userData);
    console.log('Registration response received:', response);
    return response.data;
  } catch (error) {
    console.error('Registration API error:', error.response || error);
    throw error;
  }
};

export const login = async (userData) => {
  try {
    console.log('Sending login request with data:', userData);
    const response = await API.post('/auth/login', userData);
    console.log('Login response received:', response);
    return response.data;
  } catch (error) {
    console.error('Login API error:', error.response || error);
    throw error;
  }
};

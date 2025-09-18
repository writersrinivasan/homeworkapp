import axios from 'axios';
import API from '../src/services/api';
import { register, login } from '../src/services/auth';

// Mock axios
jest.mock('axios');

describe('API Services', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  describe('API interceptors', () => {
    test('adds authorization header when token exists', async () => {
      // Setup token in localStorage
      localStorage.setItem('userToken', 'test-token');
      
      // Configure mock response
      axios.create.mockReturnValue({
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        },
        get: jest.fn().mockResolvedValue({ data: {} })
      });
      
      // Initialize API with the interceptor
      const api = API;
      
      // Extract the request interceptor function
      const requestInterceptor = axios.create().interceptors.request.use.mock.calls[0][0];
      
      // Call the interceptor with a mock config
      const config = { headers: {} };
      const result = await requestInterceptor(config);
      
      // Verify token was added to headers
      expect(result.headers['Authorization']).toBe('Bearer test-token');
    });
    
    test('does not add authorization header when token does not exist', async () => {
      // Configure mock response
      axios.create.mockReturnValue({
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        },
        get: jest.fn().mockResolvedValue({ data: {} })
      });
      
      // Initialize API with the interceptor
      const api = API;
      
      // Extract the request interceptor function
      const requestInterceptor = axios.create().interceptors.request.use.mock.calls[0][0];
      
      // Call the interceptor with a mock config
      const config = { headers: {} };
      const result = await requestInterceptor(config);
      
      // Verify no authorization header was added
      expect(result.headers['Authorization']).toBeUndefined();
    });
  });

  describe('Authentication Service', () => {
    test('register makes correct API call and returns data', async () => {
      const mockUserData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      };
      
      const mockResponse = { 
        data: { 
          success: true,
          token: 'test-token'
        }
      };
      
      axios.create().post.mockResolvedValueOnce(mockResponse);
      
      const result = await register(mockUserData);
      
      expect(result).toEqual(mockResponse.data);
    });
    
    test('login makes correct API call and returns data', async () => {
      const mockUserData = {
        email: 'test@example.com',
        password: 'password123'
      };
      
      const mockResponse = { 
        data: { 
          success: true,
          token: 'test-token'
        }
      };
      
      axios.create().post.mockResolvedValueOnce(mockResponse);
      
      const result = await login(mockUserData);
      
      expect(result).toEqual(mockResponse.data);
    });
  });
});

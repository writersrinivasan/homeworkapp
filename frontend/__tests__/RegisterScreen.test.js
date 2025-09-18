import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import RegisterScreen from '../src/screens/RegisterScreen';
import { AuthContext } from '../src/context/AuthContext';
import * as authService from '../src/services/auth';

// Mock navigation
const mockNavigation = {
  navigate: jest.fn(),
};

// Mock auth service
jest.mock('../src/services/auth', () => ({
  register: jest.fn(),
}));

describe('RegisterScreen', () => {
  const mockLogin = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders correctly', () => {
    const { getByText, getByPlaceholderText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <RegisterScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    expect(getByText('Register')).toBeTruthy();
    expect(getByPlaceholderText('Name')).toBeTruthy();
    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByText('Go to Login')).toBeTruthy();
  });

  test('navigates to login screen', () => {
    const { getByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <RegisterScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.press(getByText('Go to Login'));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('Login');
  });

  test('shows validation error for empty fields', async () => {
    const { getByText, findByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <RegisterScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.press(getByText('Register'));
    
    const errorMessage = await findByText('Please fill in all fields');
    expect(errorMessage).toBeTruthy();
    expect(authService.register).not.toHaveBeenCalled();
  });

  test('handles registration success with token', async () => {
    const mockResponse = { 
      data: { 
        token: 'test-token',
        user: {
          id: '123',
          name: 'Test User',
          email: 'test@example.com'
        }
      }
    };
    authService.register.mockResolvedValueOnce(mockResponse);

    const { getByPlaceholderText, getByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <RegisterScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByPlaceholderText('Name'), 'Test User');
    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(authService.register).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockLogin).toHaveBeenCalledWith(mockResponse.data.token);
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Home');
    });
  });

  test('handles registration success without token', async () => {
    const mockResponse = { success: true };
    authService.register.mockResolvedValueOnce(mockResponse);

    const { getByPlaceholderText, getByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <RegisterScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByPlaceholderText('Name'), 'Test User');
    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(authService.register).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Login');
    });
  });
});

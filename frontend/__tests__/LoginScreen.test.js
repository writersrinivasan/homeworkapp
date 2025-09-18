import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../src/screens/LoginScreen';
import { AuthContext } from '../src/context/AuthContext';
import * as authService from '../src/services/auth';

// Mock navigation
const mockNavigation = {
  navigate: jest.fn(),
};

// Mock auth service
jest.mock('../src/services/auth', () => ({
  login: jest.fn(),
}));

describe('LoginScreen', () => {
  const mockLogin = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders correctly', () => {
    const { getByText, getByPlaceholderText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <LoginScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    expect(getByText('Login')).toBeTruthy();
    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByText("Don't have an account? Register")).toBeTruthy();
  });

  test('navigates to register screen', () => {
    const { getByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <LoginScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.press(getByText("Don't have an account? Register"));
    expect(mockNavigation.navigate).toHaveBeenCalledWith('Register');
  });

  test('handles login success', async () => {
    const mockResponse = { token: 'test-token' };
    authService.login.mockResolvedValueOnce(mockResponse);

    const { getByPlaceholderText, getByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <LoginScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'password123');
    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockLogin).toHaveBeenCalledWith(mockResponse.token);
      expect(mockNavigation.navigate).toHaveBeenCalledWith('Home');
    });
  });

  test('displays error on login failure', async () => {
    const mockError = { response: { data: { error: 'Invalid credentials' } } };
    authService.login.mockRejectedValueOnce(mockError);

    const { getByPlaceholderText, getByText, findByText } = render(
      <AuthContext.Provider value={{ login: mockLogin }}>
        <LoginScreen navigation={mockNavigation} />
      </AuthContext.Provider>
    );

    fireEvent.changeText(getByPlaceholderText('Email'), 'test@example.com');
    fireEvent.changeText(getByPlaceholderText('Password'), 'wrongpassword');
    fireEvent.press(getByText('Login'));

    const errorMessage = await findByText('Invalid credentials');
    expect(errorMessage).toBeTruthy();
    expect(mockLogin).not.toHaveBeenCalled();
  });
});

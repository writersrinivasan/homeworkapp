import React, { useState, createContext, useEffect } from 'react';
import { Platform } from 'react-native';
import StorageAdapter from '../utils/StorageAdapter';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const login = async (newToken) => {
    setToken(newToken);
    await StorageAdapter.setItem('userToken', newToken);
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    await StorageAdapter.removeItem('userToken');
  };

  const isLoggedIn = async () => {
    try {
      let userToken = await StorageAdapter.getItem('userToken');
      setToken(userToken);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, user, token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

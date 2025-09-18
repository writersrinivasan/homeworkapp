// Cross-platform storage adapter
// Uses localStorage for web and AsyncStorage for native platforms

import { Platform } from 'react-native';

let AsyncStorage;

// Only import AsyncStorage for native platforms to avoid webpack errors
if (Platform.OS !== 'web') {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

const StorageAdapter = {
  async getItem(key) {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(key);
      } else {
        return await AsyncStorage.getItem(key);
      }
    } catch (e) {
      console.log('Storage get error:', e);
      return null;
    }
  },
  
  async setItem(key, value) {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(key, value);
      } else {
        await AsyncStorage.setItem(key, value);
      }
    } catch (e) {
      console.log('Storage set error:', e);
    }
  },
  
  async removeItem(key) {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem(key);
      } else {
        await AsyncStorage.removeItem(key);
      }
    } catch (e) {
      console.log('Storage remove error:', e);
    }
  }
};

export default StorageAdapter;

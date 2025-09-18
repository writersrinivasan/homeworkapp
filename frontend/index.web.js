import React from 'react';
import { AppRegistry } from 'react-native';
import App from './App';

// Register the app
AppRegistry.registerComponent('App', () => App);

// Mount the app
AppRegistry.runApplication('App', {
  rootTag: document.getElementById('root')
});

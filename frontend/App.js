import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import AuthNavigator from './src/navigation/AuthNavigator';
import { AuthContext, AuthProvider } from './src/context/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
};

const Root = () => {
  const { token } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {token ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default App;

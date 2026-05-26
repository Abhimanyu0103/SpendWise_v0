import React, { useEffect, useState } from 'react';

import RNBootSplash from 'react-native-bootsplash';
import SplashScreen from './src/screens/SplashScreen';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { ExpenseProvider } from './src/context/ExpenseContext';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {

      await new Promise(resolve =>
        setTimeout(() => resolve(null), 500),
      );

      RNBootSplash.hide({ fade: true });

      setLoading(false);
    };

    initializeApp();
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <ExpenseProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </ExpenseProvider>
  );
};

export default App;
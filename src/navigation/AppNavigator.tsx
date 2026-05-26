import React, { useEffect, useState } from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
//import AsyncStorage from '@react-native-async-storage/async-storage';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupPage';
import DashboardScreen from '../screens/Dashboard';
import Toast from 'react-native-toast-message';
import TabNavigator from './TabNavigator';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import { storage } from '../storage/mmkv';

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
  Tabs:       undefined;
  AddExpense: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {

  const [initialRoute, setInitialRoute] = useState<'Login' | 'Tabs'>('Login');
  const [checking, setChecking]         = useState(true);

  useEffect(() => {
  const checkSession = async () => {
    try {
      const isLoggedIn = await storage.getBoolAsync('isLoggedIn');
      if (isLoggedIn) setInitialRoute('Tabs');
    } catch (e) {
      console.error(e);
    } finally {
      setChecking(false);
    }
  };
  checkSession();
}, []);

  if (checking) return null;
  return (
    <>
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
      />

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Signup"
        component={SignupScreen}
      />

      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
      />

      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
      />

      <Stack.Screen
        name="AddExpense"
        component={AddExpenseScreen}
        options={{
          presentation: 'modal', 
          headerShown: false,
        }}
      />

    </Stack.Navigator>

    <Toast />

    </>

  );
}
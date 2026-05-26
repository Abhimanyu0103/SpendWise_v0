import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../theme/themes';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

export default function WelcomeScreen() {

  const navigation = useNavigation<NavigationProp>();
  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.content}>
        <Text style={styles.logo}>💰</Text>

        <Text style={styles.heading}>
          Welcome to SpendWise
        </Text>

        <Text style={styles.description}>
          Take control of your finances. Track expenses,
          set budgets, and save smarter.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        
        <Pressable
          style={({ pressed }) => [
            styles.loginButton,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginButtonText}>
            Log In
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.signupButton,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.navigate('Signup')}
        >
          <Text style={styles.signupButtonText}>
            Create Account
          </Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.screenContainer,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },

  logo: {
    fontSize: 70,
    marginBottom: 30,
  },

  heading: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },

  description: {
    fontSize: 18,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 26,
  },

  buttonContainer: {
    paddingBottom: 40,
  },

  loginButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },

  signupButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },

  loginButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '600',
  },

  signupButtonText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '600',
  },

  pressed: {
    opacity: 0.7,
  },
});
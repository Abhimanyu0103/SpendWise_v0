import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Pressable, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { colors, spacing, typography, globalStyles } from '../../theme/themes';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
//import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { storage } from '../../storage/mmkv';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function LoginScreen() {
    
  const navigation = useNavigation<NavigationProp>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = async () => {
    let valid = true;

    if (!email.trim()) {
      setEmailError('Email is required');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (valid) {
      try {
      const users = await storage.getArrayAsync('users');

      if (!users || users.length === 0) {
        Toast.show({
          type: 'error',
          text1: 'No accounts found',
          text2: 'Please sign up first.',
          visibilityTime: 3000,
        });
        return;
      }

      const matchedUser = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (matchedUser) {
        await storage.setBoolAsync('isLoggedIn', true);
        await storage.setMapAsync('currentUser', matchedUser);

        Toast.show({
          type: 'success',
          text1: 'Welcome back!',
          text2: `Logged in successfully!`,
          visibilityTime: 2000,
        });

        setTimeout(() => navigation.navigate('Tabs'), 1000);

      } else {
        Toast.show({
          type: 'error',
          text1: 'Login Failed',
          text2: 'Invalid email or password.',
          visibilityTime: 3000,
        });
      }

    } catch (error) {
      console.error('Login failed:', error);
    }
}
};

  return (
    <KeyboardAvoidingView
      style={globalStyles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.container}>
          
          <View style={styles.contentContainer}>

            <Pressable
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.signupLink}>
                  Back
                </Text>
            </Pressable>
            
            <View style={styles.headerContainer}>
              <Text style={styles.title}>
                Welcome back
              </Text>

              <Text style={styles.subtitle}>
                Sign in to continue
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                EMAIL
              </Text>

              <TextInput
                placeholder="you@email.com"
                placeholderTextColor={colors.textTertiary}
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {!!emailError && (
                <Text style={styles.errorText}>
                  {emailError}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                PASSWORD
              </Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor={colors.textTertiary}
                  value={password}
                  onChangeText={setPassword}
                  style={styles.passwordInput}
                  secureTextEntry={!showPassword}
                />

                <Pressable
                  onPress={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  <Text style={styles.eyeIcon}>
                    {showPassword ? '👀' : '👁️'}
                  </Text>
                </Pressable>
              </View>

              {!!passwordError && (
                <Text style={styles.errorText}>
                  {passwordError}
                </Text>
              )}
            </View>

            <Pressable
              onPress={() =>
                console.log('Forgot Password')
              }
            >
              <Text style={styles.forgotPassword}>
                Forgot password?
              </Text>
            </Pressable>
          </View>

          <View style={styles.bottomContainer}>
            
            <Pressable
              style={({ pressed }) => [
                styles.signInButton,
                pressed && styles.pressed,
              ]}
              onPress={() => handleLogin()}
            >
              <Text style={styles.signInButtonText}>
                Sign In
              </Text>
            </Pressable>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>
                Don't have an account?{' '}
              </Text>

              <Pressable
                onPress={() => navigation.navigate('Signup')}
              >
                <Text style={styles.signupLink}>
                  Sign Up
                </Text>
              </Pressable>
            </View>

          </View>

        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.screenContainer,
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },

  contentContainer: {
    paddingTop: 80,
  },

  headerContainer: {
    marginBottom: spacing.xl,
  },

  title: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },

  inputGroup: {
    marginBottom: spacing.lg,
  },

  label: {
    color: colors.textSecondary,
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },

  input: {
    backgroundColor: '#1A1F2E',
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2A3142',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1F2E',
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: '#2A3142',
  },

  passwordInput: {
    flex: 1,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 16,
  },

  eyeIcon: {
    fontSize: 18,
  },

  forgotPassword: {
    color: colors.primary,
    textAlign: 'right',
    fontSize: 14,
    fontWeight: '600',
  },

  bottomContainer: {
    paddingBottom: spacing.xl,
  },

  signInButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },

  signInButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '700',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  signupText: {
    color: colors.textSecondary,
    fontSize: 15,
  },

  signupLink: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },

  errorText: {
    color: '#FF6B6B',
    marginTop: spacing.xs,
    fontSize: 13,
  },

  pressed: {
    opacity: 0.7,
  },
});
import React, { useState } from 'react';

import { StyleSheet, Text, TextInput, View, Pressable, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView } from 'react-native';
import { colors, spacing, typography, globalStyles } from '../../theme/themes';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

import { SafeAreaView } from 'react-native-safe-area-context';

//import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { storage } from '../../storage/mmkv';

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

export default function SignupScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [income, setIncome] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSignup = async () => {
    let valid = true;

    if (!fullName.trim()) {
      setNameError('Full name is required');
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
        setEmailError('Email is required');
        valid = false;
    } else if (!emailRegex.test(email)) {
        setEmailError('Enter a valid email address');
        valid = false;
    }

    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    } else if (password.length < 8) {
      setPasswordError(
        'Password must be at least 8 characters',
      );
      valid = false;
    }

    if (valid) {

    try {
        const existingUsers = await storage.getArrayAsync('users') || [];

        const emailExists = existingUsers.some(
        (u: any) => u.email === email
        );
        if (emailExists) {
            Toast.show({
                type: 'error',
                text1: 'Email already registered',
                visibilityTime: 2000,
            });
            return;
        }

        const newUser = { fullName, email, password, income };
        const updatedUsers = [...existingUsers, newUser];

        await storage.setArrayAsync('users', updatedUsers);

        Toast.show({
            type: 'success',
            text1: 'Account created successfully!',
            visibilityTime: 2000,   
        });

        setTimeout(() => {
            navigation.navigate('Login');
        }, 1500);

    } catch (error) {
        
        Toast.show({
            type: 'error',
            text1: 'Signup failed.',
            visibilityTime: 2000,
        });
        console.error('Signup failed:', error);
    }
}};

  return (
    <KeyboardAvoidingView
      style={globalStyles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.container}>
          
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            
            <View style={styles.headerContainer}>
              <Text style={styles.title}>
                Create Account
              </Text>

              <Text style={styles.subtitle}>
                Start tracking your expenses
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                FULL NAME
              </Text>

              <TextInput
                placeholder="John Doe"
                placeholderTextColor={colors.textTertiary}
                value={fullName}
                onChangeText={text => {

                const filtered = text.replace(/[0-9]/g, '');
                  setFullName(filtered);

                  if (nameError) {
                    setNameError('');
                  }
                }}
                style={styles.input}
              />

              {!!nameError && (
                <Text style={styles.errorText}>
                  {nameError}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                EMAIL
              </Text>

              <TextInput
                placeholder="you@email.com"
                placeholderTextColor={colors.textTertiary}
                value={email}
                onChangeText={text => {
                  setEmail(text);

                  if (emailError) {
                    setEmailError('');
                  }
                }}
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

              <TextInput
                placeholder="Minimum 8 characters"
                placeholderTextColor={colors.textTertiary}
                value={password}
                onChangeText={text => {
                  setPassword(text);

                  if (passwordError) {
                    setPasswordError('');
                  }
                }}
                style={styles.input}
                secureTextEntry
              />

              {!!passwordError && (
                <Text style={styles.errorText}>
                  {passwordError}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                MONTHLY INCOME (OPTIONAL)
              </Text>

              <View style={styles.incomeContainer}>
                <Text style={styles.rupeeSymbol}>
                  ₹
                </Text>

                <TextInput
                  placeholder="50000"
                  placeholderTextColor={
                    colors.textTertiary
                  }
                  value={income}
                  onChangeText={text => {
                    const numbersOnly = text.replace(/[^0-9]/g, '');
                    setIncome(numbersOnly);
                }}
                  style={styles.incomeInput}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.createButton,
                pressed && styles.pressed,
              ]}
              onPress={handleSignup}
            >
              <Text style={styles.createButtonText}>
                Create Account
              </Text>
            </Pressable>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>
                Already have an account?{' '}
              </Text>

              <Pressable
                onPress={() =>
                  navigation.navigate('Login')
                }
              >
                <Text style={styles.footerLink}>
                  Sign In
                </Text>
              </Pressable>
            </View>

          </ScrollView>

        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.screenContainer,
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 70,
    paddingBottom: spacing.xl,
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

  incomeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1F2E',
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: '#2A3142',
  },

  signupLink: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },

  rupeeSymbol: {
    color: colors.textPrimary,
    fontSize: 18,
    marginRight: spacing.sm,
  },

  incomeInput: {
    flex: 1,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontSize: 16,
  },

  createButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },

  createButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '700',
  },

  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: 15,
  },

  footerLink: {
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
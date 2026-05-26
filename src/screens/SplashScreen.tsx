import React from 'react';

import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles, spacing, typography} from '../theme/themes';
import { SafeAreaView } from 'react-native-safe-area-context';

const SplashScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.background}
      />

      <View style={styles.container}>
        
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>
            ₹
          </Text>
        </View>

        <Text style={styles.appName}>
          SpendWise
        </Text>

        <Text style={styles.tagline}>
          Track every rupee
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  safeArea: {
    ...globalStyles.screenContainer,
  },

  container: {
    ...globalStyles.flex,
    ...globalStyles.center,

    paddingHorizontal: spacing.lg,
  },

  logoContainer:{
     width: 90,
    height: 90,

    backgroundColor: colors.primary,

    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 20,
  },

  logo: {
    ...typography.logo,

    color: '#0B1215',
  },

  appName: {
    ...typography.title,

    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },

  tagline: {
    ...typography.subtitle,

    color: colors.textSecondary,
  },
});
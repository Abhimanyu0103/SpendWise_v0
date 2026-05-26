import {
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';

export const colors = {
  background: '#0B1215',
  primary: '#00D09E',

  textPrimary: '#FFFFFF',
  textSecondary: '#A9B4C0',
  textTertiary: '#57606d',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

interface Typography {
  logo: TextStyle;
  title: TextStyle;
  subtitle: TextStyle;
}

export const typography: Typography = {
  logo: {
    fontSize: 52,
    fontWeight: '700',
  },

  title: {
    fontSize: 36,
    fontWeight: '700',
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '400',
  },
};

interface GlobalStyles {
  flex: ViewStyle;

  center: ViewStyle;

  screenContainer: ViewStyle;
}

export const globalStyles = StyleSheet.create<GlobalStyles>({
  flex: {
    flex: 1,
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
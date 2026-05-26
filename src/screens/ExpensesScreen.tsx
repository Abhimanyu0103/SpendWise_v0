import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExpensesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Expenses Screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0f1117', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  text: { 
    color: '#fff', 
    fontSize: 18 
  },
});
import React from 'react';
import { Text, StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SettingsScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      
      <View>
        <Pressable
          onPress={() => navigation.navigate('Login')}
          >
          <Text style={styles.text}>Settings Screen</Text>
        </Pressable>
      </View>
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
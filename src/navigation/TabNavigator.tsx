import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; 

import DashboardScreen  from '../screens/Dashboard';
import ExpensesScreen   from '../screens/ExpensesScreen';
import ReportsScreen    from '../screens/ReportScreen';
import SettingsScreen   from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const icons: Record<string, string> = {
  Home:     '🏠',
  Expenses: '📋',
  Reports:  '📊',
  Settings: '⚙️',
};

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets(); 

  return (
    <View style={styles.tabBarWrapper}>
      <View style={[
        styles.tabBar, 
        // eslint-disable-next-line react-native/no-inline-styles
        { paddingBottom: insets.bottom > 0 ? insets.bottom : 16 }
      ]}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isCenter  = route.name === 'Add';

          if (isCenter) {
            return (
              <Pressable
                key={route.key}
                style={styles.fabWrapper}
                onPress={() => navigation.navigate('AddExpense')}
              >
                <View style={styles.fab}>
                  <Text style={styles.fabText}>+</Text>
                </View>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={route.key}
              style={styles.tabItem}
              onPress={() => navigation.navigate(route.name)}
            >
              <Text style={styles.tabIcon}>{icons[route.name]}</Text>
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {route.name}
              </Text>
              {isFocused && <View style={styles.activeIndicator} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      // eslint-disable-next-line react/no-unstable-nested-components
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home"     component={DashboardScreen} />
      <Tab.Screen name="Expenses" component={ExpensesScreen} />
      <Tab.Screen name="Add"      component={ExpensesScreen} />
      <Tab.Screen name="Reports"  component={ReportsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1c1f2a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    width: '100%',
    paddingTop: 12, 
    paddingHorizontal: 10,
    alignItems: 'center',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 4,
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  tabLabel: {
    color: '#6b7280',
    fontSize: 11,
  },
  tabLabelActive: {
    color: '#00d4aa',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    top: -12,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#00d4aa',
  },
  fabWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -40,       
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#00d4aa',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#00d4aa',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  fabText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 36,
  },
});
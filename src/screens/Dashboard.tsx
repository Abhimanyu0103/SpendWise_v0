import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  Pressable, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
//import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpenses, getBudget } from '../api/expense';
import ExpenseItem from '../components/ExpenseItem';
import { storage } from '../storage/mmkv';
import { useExpenses } from '../context/ExpenseContext';


export default function DashboardScreen({ navigation }: any) {
  const { expenses, setExpenses } = useExpenses();
  const [username, setUsername]   = useState('');
  const [initials, setInitials]   = useState('');
  const [budget, setBudget]       = useState<any>(null);
  const [loading, setLoading]     = useState(true);


  useEffect(() => {
  const loadData = async () => {
    try {
      const userData = await storage.getMapAsync('currentUser') as any;

      if (userData) {
        setUsername(userData.fullName);
        const parts = userData.fullName.trim().split(' ');
        const ini = parts.map((p: string) => p[0]).join('').toUpperCase();
        setInitials(ini.slice(0, 2));
      }

      const [expenseData, budgetData] = await Promise.all([
        getExpenses(),
        getBudget(),
      ]);

      setExpenses(expenseData);
      setBudget(budgetData);

      

    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  loadData();
}, [setExpenses]);

  const income       = budget?.monthly ?? 0;
  const totalExpense = expenses.reduce((sum: number, e: any) => sum + e.amount, 0);
  const balance      = income - totalExpense;
  const recentThree  = expenses.slice(0, 3);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#00d4aa" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        // eslint-disable-next-line react-native/no-inline-styles
        contentContainerStyle={{ paddingBottom: 200 }}
      >

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.username}>{username}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>
            ₹{balance.toLocaleString('en-IN')}
          </Text>
          <View style={styles.balanceRow}>
            <View>
              <Text style={styles.balanceSub}>Income</Text>
              <Text style={styles.balanceIncome}>
                ↑ ₹{income.toLocaleString('en-IN')}
              </Text>
            </View>
            <View>
              <Text style={styles.balanceSub}>Expenses</Text>
              <Text style={styles.balanceExpense}>
                ↓ ₹{totalExpense.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Expenses</Text>
          <Pressable onPress={() => navigation.navigate('Expenses')}>
            <Text style={styles.seeAll}>See All →</Text>
          </Pressable>
        </View>

        {recentThree.map((expense: any) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onPress={() => console.log('tapped', expense.id)}
          />
        ))}

        

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#0f1117', paddingHorizontal: 20 },
  loader:         { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f1117' },
  header:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 24 },
  greeting:       { color: '#9ca3af', fontSize: 14 },
  username:       { color: '#ffffff', fontSize: 22, fontWeight: 'bold' },
  avatar:         { width: 44, height: 44, borderRadius: 22, backgroundColor: '#00d4aa', justifyContent: 'center', alignItems: 'center' },
  avatarText:     { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  balanceCard:    { borderRadius: 20, padding: 24, marginBottom: 28, backgroundColor: '#00c9a7' },
  balanceLabel:   { color: 'rgba(0, 0, 0, 0.8)', fontSize: 18, marginBottom: 6 },
  balanceAmount:  { color: '#000000', fontSize: 36, fontWeight: 'bold', marginBottom: 20 },
  balanceRow:     { flexDirection: 'row', justifyContent: 'space-between' },
  balanceSub:     { color: 'rgba(0, 0, 0, 0.75)', fontSize: 14, marginBottom: 2 },
  balanceIncome:  { color: '#000000', fontWeight: '600', fontSize: 15 },
  balanceExpense: { color: '#000000', fontWeight: '600', fontSize: 15 },
  sectionHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle:   { color: '#fff', fontSize: 18, fontWeight: '600' },
  seeAll:         { color: '#00d4aa', fontSize: 14 },

});
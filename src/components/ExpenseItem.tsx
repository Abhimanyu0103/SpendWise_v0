import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

type Props = {
  expense: {
    id: number;
    icon: string;
    name: string;
    date: string;
    amount: number;
  };
  onPress?: () => void;
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return `Today, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }
  return date.toLocaleDateString();
};

export default function ExpenseItem({ expense, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
      onPress={onPress}
    >
      <View style={styles.iconBox}>
        <Text style={styles.emoji}>{expense.icon}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{expense.name}</Text>
        <Text style={styles.date}>{formatDate(expense.date)}</Text>
      </View>
      <Text style={styles.amount}>
        -₹{expense.amount.toLocaleString('en-IN')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row:     { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c1f2a', borderRadius: 14, padding: 14, marginBottom: 10 },
  iconBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#2a2d3a', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  emoji:   { fontSize: 20 },
  info:    { flex: 1 },
  name:    { color: '#fff', fontSize: 15, fontWeight: '500' },
  date:    { color: '#6b7280', fontSize: 12, marginTop: 3 },
  amount:  { color: '#ef4444', fontWeight: '600', fontSize: 15 },
});
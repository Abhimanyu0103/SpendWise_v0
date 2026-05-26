import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  Pressable, ScrollView, Platform, Alert,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { getCategories, addExpense } from '../api/expense';
import { useExpenses } from '../context/ExpenseContext';

export default function AddExpenseScreen({ navigation }: any) {
  const { addExpense: addToContext } = useExpenses();

  const [amount, setAmount]             = useState('');
  const [selectedCategory, setSelected] = useState<any>(null);
  const [date, setDate]                 = useState(new Date());
  const [showPicker, setShowPicker]     = useState(false);
  const [note, setNote]                 = useState('');
  const [categories, setCategories]     = useState<any[]>([]);
  const [loading, setLoading]           = useState(false);
  const [catLoading, setCatLoading]     = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories:', err);
      } finally {
        setCatLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const onDateChange = (_: any, selectedDate?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
  };

  const formatDisplayDate = (d: Date) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const handleSave = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter an amount greater than 0.');
      return;
    }

    if (!selectedCategory) {
      Alert.alert('No Category', 'Please select a category.');
      return;
    }

    setLoading(true);

    try {
      const newExpense = {
        amount:   parseFloat(amount),
        category: selectedCategory.name,
        icon:     selectedCategory.icon,
        name:     note.trim() || selectedCategory.name,
        note:     note.trim(),
        date:     date.toISOString(),
      };

      const saved = await addExpense(newExpense);

      addToContext(saved);

      navigation.goBack();

    } catch (err) {
      Alert.alert('Error', 'Failed to save expense. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </Pressable>
        <Text style={styles.title}>Add Expense</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        // eslint-disable-next-line react-native/no-inline-styles
        contentContainerStyle={{ paddingBottom: 120 }}
      >

        <View style={styles.amountContainer}>
          <Text style={styles.rupee}>₹</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="0"
            placeholderTextColor="#4b5563"
            value={amount}
            onChangeText={text => setAmount(text.replace(/[^0-9.]/g, ''))}
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        <Text style={styles.sectionLabel}>Category</Text>

        {catLoading ? (
          // eslint-disable-next-line react-native/no-inline-styles
          <ActivityIndicator color="#00d4aa" style={{ marginVertical: 16 }} />
        ) : (
          <View style={styles.chipsContainer}>
            {categories.map((cat: any) => {
              const isSelected = selectedCategory?.id === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  style={[
                    styles.chip,
                    isSelected && { backgroundColor: cat.color, borderColor: cat.color }
                  ]}
                  onPress={() => setSelected(cat)}
                >
                  <Text style={styles.chipIcon}>{cat.icon}</Text>
                  <Text style={[
                    styles.chipText,
                    isSelected && styles.chipTextSelected
                  ]}>
                    {cat.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        <Text style={styles.sectionLabel}>Date</Text>

        <Pressable
          style={styles.dateButton}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateIcon}>📅</Text>
          <Text style={styles.dateText}>{formatDisplayDate(date)}</Text>
          <Text style={styles.dateChevron}>›</Text>
        </Pressable>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            maximumDate={new Date()} 
          />
        )}

        <Text style={styles.sectionLabel}>Note <Text style={styles.optional}>(Optional)</Text></Text>

        <TextInput
          style={styles.noteInput}
          placeholder="e.g. Lunch with team"
          placeholderTextColor="#4b5563"
          value={note}
          onChangeText={setNote}
          maxLength={100}
        />

      </ScrollView>

      <View style={styles.saveContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            pressed && { opacity: 0.85 },
            loading && { opacity: 0.6 }
          ]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.saveText}>Save Expense</Text>
          }
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: '#0f1117' },
  header:           { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  backBtn:          { color: '#fff', fontSize: 26 },
  title:            { color: '#fff', fontSize: 18, fontWeight: '600' },

  amountContainer:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 32 },
  rupee:            { color: '#00d4aa', fontSize: 40, fontWeight: 'bold', marginRight: 4 },
  amountInput:      { color: '#fff', fontSize: 56, fontWeight: 'bold', minWidth: 120, textAlign: 'center' },

  sectionLabel:     { color: '#9ca3af', fontSize: 13, fontWeight: '600', marginBottom: 12, marginTop: 8, paddingHorizontal: 20 },
  optional:         { color: '#6b7280', fontWeight: '400' },
  chipsContainer:   { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: 20, marginBottom: 8 },
  chip:             { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#2a2d3a', borderRadius: 50, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#1c1f2a', gap: 6 },
  chipIcon:         { fontSize: 16 },
  chipText:         { color: '#9ca3af', fontSize: 14, fontWeight: '500' },
  chipTextSelected: { color: '#fff', fontWeight: '700' },

  dateButton:       { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c1f2a', borderRadius: 14, padding: 16, marginHorizontal: 20, marginBottom: 8 },
  dateIcon:         { fontSize: 18, marginRight: 12 },
  dateText:         { color: '#fff', fontSize: 15, flex: 1 },
  dateChevron:      { color: '#6b7280', fontSize: 22 },

  noteInput:        { backgroundColor: '#1c1f2a', borderRadius: 14, padding: 16, color: '#fff', fontSize: 15, marginHorizontal: 20, marginBottom: 8 },

  saveContainer:    { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#0f1117' },
  saveButton:       { backgroundColor: '#00d4aa', borderRadius: 16, padding: 18, alignItems: 'center' },
  saveText:         { color: '#fff', fontSize: 16, fontWeight: '700' },
});
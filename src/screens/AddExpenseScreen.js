import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useExpenses } from '../context/ExpensesContext';

export default function AddExpenseScreen({ navigation }) {
  const { addExpense } = useExpenses();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  function onSave() {
    if (!title.trim() || !amount) {
      Alert.alert('Validation', 'Please enter title and amount');
      return;
    }
    const value = Number(amount);
    if (Number.isNaN(value) || value <= 0) {
      Alert.alert('Validation', 'Amount must be a positive number');
      return;
    }
    addExpense({ title, amount: value });
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Title'
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder='Amount'
        value={amount}
        onChangeText={setAmount}
        keyboardType='decimal-pad'
        style={styles.input}
      />
      <Button title='Save' onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 24, paddingHorizontal: 16, gap: 12, backgroundColor: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});

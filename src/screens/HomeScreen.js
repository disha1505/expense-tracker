import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpensesContext';
import { format } from 'date-fns';

export default function HomeScreen({ navigation }) {
  const { expenses, deleteExpense } = useExpenses();
  const { logout, user, updateSalary } = useAuth();

  const total = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const salary = Number(user?.salary || 0);

  const formatINR = (value) => {
    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2,
      }).format(Number(value) || 0);
    } catch (error) {
      return `₹${(Number(value) || 0).toFixed(2)}`;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Expenses</Text>
      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.salaryRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.salaryLabel}>Monthly salary</Text>
          <TextInput
            placeholder="Enter salary"
            defaultValue={salary ? String(salary) : ''}
            keyboardType="numeric"
            onEndEditing={(e) => updateSalary(e.nativeEvent.text)}
            style={styles.input}
          />
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Used</Text>
          <Text style={styles.summaryValue}>{formatINR(total)}</Text>
          <Text style={styles.summarySub}>
            {salary > 0 ? `${Math.min(100, (total / salary) * 100).toFixed(1)}%` : '—'}
          </Text>
        </View>
      </View>

      <Text style={styles.total}>Total: {formatINR(total)}</Text>

      <FlatList
        data={[...expenses].sort((a, b) => new Date(b.date) - new Date(a.date))}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No expenses yet</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.sub}>{format(new Date(item.date), 'PP p')}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>{formatINR(item.amount)}</Text>
              <Text style={styles.percentLabel}>
                {salary > 0 ? `${(((Number(item.amount) || 0) / salary) * 100).toFixed(1)}%` : '—'}
              </Text>
            </View>
            <TouchableOpacity onPress={() => deleteExpense(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddExpense')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 24, paddingHorizontal: 16, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  logout: { position: 'absolute', right: 16, top: 24, padding: 6 },
  logoutText: { color: '#1e90ff', fontWeight: '600' },
  salaryRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginBottom: 8 },
  salaryLabel: { color: '#666', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  summaryBox: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, backgroundColor: '#f6f8fa', alignItems: 'flex-end' },
  summaryTitle: { color: '#666', fontSize: 12 },
  summaryValue: { fontWeight: '700' },
  summarySub: { color: '#666' },
  total: { fontSize: 16, marginBottom: 12 },
  empty: { textAlign: 'center', color: '#666', marginTop: 24 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  title: { fontSize: 16, fontWeight: '600' },
  sub: { color: '#666' },
  amount: { fontWeight: '700', marginRight: 8 },
  percentLabel: { color: '#666', fontSize: 12, marginTop: 2, textAlign: 'right' },
  delete: { color: '#d00', fontWeight: '600' },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e90ff',
    elevation: 3,
  },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 28, marginTop: -2 },
});

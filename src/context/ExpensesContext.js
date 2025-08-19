import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadExpenses, saveExpenses } from '../storage/expensesStorage';

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await loadExpenses();
      setExpenses(data);
    })();
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  function addExpense(expenseInput) {
    const expense = {
      id: String(Date.now()),
      title: expenseInput.title.trim(),
      amount: Number(expenseInput.amount),
      date: expenseInput.date ? new Date(expenseInput.date).toISOString() : new Date().toISOString(),
    };
    setExpenses(prev => [expense, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses(prev => prev.filter(e => e.id !== id));
  }

  const value = useMemo(() => ({ expenses, addExpense, deleteExpense }), [expenses]);

  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpensesProvider');
  return ctx;
}

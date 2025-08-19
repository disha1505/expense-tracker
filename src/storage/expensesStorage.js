import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'expenses_v1';

export async function loadExpenses() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.warn('loadExpenses error', error);
    return [];
  }
}

export async function saveExpenses(expenses) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.warn('saveExpenses error', error);
  }
}

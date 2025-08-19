import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'auth_users_v1';
const CURRENT_USER_KEY = 'auth_current_user_v1';

export async function loadUsers() {
  try {
    const json = await AsyncStorage.getItem(USERS_KEY);
    return json ? JSON.parse(json) : {};
  } catch (error) {
    console.warn('loadUsers error', error);
    return {};
  }
}

export async function saveUsers(users) {
  try {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users || {}));
  } catch (error) {
    console.warn('saveUsers error', error);
  }
}

export async function loadCurrentUser() {
  try {
    const json = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.warn('loadCurrentUser error', error);
    return null;
  }
}

export async function saveCurrentUser(user) {
  try {
    if (user) {
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      await AsyncStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch (error) {
    console.warn('saveCurrentUser error', error);
  }
}



import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadCurrentUser, loadUsers, saveCurrentUser, saveUsers } from '../storage/authStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const current = await loadCurrentUser();
      setUser(current);
      setInitializing(false);
    })();
  }, []);

  async function signup({ email, password }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const passwordStr = String(password || '');
    if (!normalizedEmail || !passwordStr) {
      throw new Error('Email and password are required');
    }
    const users = await loadUsers();
    if (users[normalizedEmail]) {
      throw new Error('An account with this email already exists');
    }
    const newUser = { id: String(Date.now()), email: normalizedEmail, salary: 0 };
    users[normalizedEmail] = { ...newUser, password: passwordStr };
    await saveUsers(users);
    await saveCurrentUser(newUser);
    setUser(newUser);
    return newUser;
  }

  async function login({ email, password }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const passwordStr = String(password || '');
    const users = await loadUsers();
    const existing = users[normalizedEmail];
    if (!existing || existing.password !== passwordStr) {
      throw new Error('Invalid credentials');
    }
    const sessionUser = { id: existing.id, email: existing.email, salary: existing.salary || 0 };
    await saveCurrentUser(sessionUser);
    setUser(sessionUser);
    return sessionUser;
  }

  async function logout() {
    await saveCurrentUser(null);
    setUser(null);
  }

  async function updateSalary(nextSalary) {
    const numericSalary = Number(nextSalary) || 0;
    const current = user;
    if (!current) return;
    const users = await loadUsers();
    const existing = users[current.email.toLowerCase()];
    if (existing) {
      users[current.email.toLowerCase()] = { ...existing, salary: numericSalary };
      await saveUsers(users);
    }
    const updatedUser = { ...current, salary: numericSalary };
    await saveCurrentUser(updatedUser);
    setUser(updatedUser);
  }

  const value = useMemo(() => ({ user, initializing, signup, login, logout, updateSalary }), [user, initializing]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}



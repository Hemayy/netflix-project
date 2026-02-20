import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AUTH_STORAGE_KEY = 'netflix_auth_user';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initialized, setInitialized] = useState(false);

  // Restore user from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email) setUser(parsed);
      }
    } catch (e) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    setInitialized(true);
  }, []);

  const login = useCallback((email, password, users) => {
    const found = users?.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { success: false, error: 'Invalid email or password.' };
    const userData = { email: found.email, name: found.name ?? found.email };
    setUser(userData);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
    return { success: true };
  }, []);

  const signup = useCallback((email, password, name, users) => {
    const exists = users?.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'An account with this email already exists.' };
    const newUser = { email, password, name: name || email };
    const updated = [...(users || []), newUser];
    localStorage.setItem('netflix_users', JSON.stringify(updated));
    const userData = { email: newUser.email, name: newUser.name };
    setUser(userData);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const getStoredUsers = useCallback(() => {
    try {
      const raw = localStorage.getItem('netflix_users');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  const value = {
    user,
    initialized,
    login,
    signup,
    logout,
    getStoredUsers,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

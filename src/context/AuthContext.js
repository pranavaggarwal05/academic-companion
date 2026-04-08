// context/AuthContext.js
// Provides authentication state (logged-in user) across the entire app.
// Uses localStorage so the session survives page refresh.

import React, { createContext, useContext, useState } from 'react';
import { getStorage, setStorage, removeStorage, KEYS } from '../utils/storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // On first load, try to restore a saved session from localStorage
  const [user, setUser] = useState(() => getStorage(KEYS.AUTH, null));

  /**
   * Login: store user info in state AND localStorage
   * @param {string} email - the full VIT email
   */
  const login = (email) => {
    // Extract username = everything before '@'
    const username = email.split('@')[0];
    const userData = { email, username };
    setUser(userData);
    setStorage(KEYS.AUTH, userData);
  };

  /**
   * Logout: clear user from state AND localStorage
   */
  const logout = () => {
    setUser(null);
    removeStorage(KEYS.AUTH);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — use this in any component instead of useContext(AuthContext)
export function useAuth() {
  return useContext(AuthContext);
}

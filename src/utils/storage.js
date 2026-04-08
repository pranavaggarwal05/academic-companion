// utils/storage.js
// Helper functions for localStorage operations

/**
 * Get a value from localStorage (parsed from JSON)
 * @param {string} key - The storage key
 * @param {*} defaultValue - Default if key doesn't exist
 */
export function getStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return defaultValue;
  }
}

/**
 * Save a value to localStorage (serialized as JSON)
 * @param {string} key - The storage key
 * @param {*} value - Value to store
 */
export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error setting localStorage key "${key}":`, err);
  }
}

/**
 * Remove a key from localStorage
 */
export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.warn(`Error removing localStorage key "${key}":`, err);
  }
}

// Storage key constants — keeps key names consistent everywhere
export const KEYS = {
  TODOS: 'ac_todos',
  BUDGET: 'ac_budget',
  REMINDERS: 'ac_reminders',
  EXAMS: 'ac_exams',
  GOALS: 'ac_goals',
  STREAK: 'ac_streak',
  HIGHLIGHTED_DATES: 'ac_highlighted_dates',
  AUTH: 'ac_auth_user',   // stores logged-in user info
};

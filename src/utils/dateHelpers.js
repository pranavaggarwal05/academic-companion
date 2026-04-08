// utils/dateHelpers.js
// Common date formatting and calculation helpers

/**
 * Format a date object or string to "Mon DD, YYYY"
 */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

/**
 * Format a date to "HH:MM AM/PM"
 */
export function formatTime(date) {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit'
  });
}

/**
 * Get the number of days between today and a target date
 * Negative = in the past, 0 = today, positive = future
 */
export function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateString);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

/**
 * Check if two dates are the same calendar day
 */
export function isSameDay(d1, d2) {
  const a = new Date(d1);
  const b = new Date(d2);
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

/**
 * Return today's date string in YYYY-MM-DD format
 */
export function todayString() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Return yesterday's date string in YYYY-MM-DD format
 */
export function yesterdayString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

/**
 * Get urgency label based on days remaining
 */
export function getUrgency(dateString) {
  const days = daysUntil(dateString);
  if (days < 0) return 'overdue';
  if (days === 0) return 'today';
  if (days <= 2) return 'urgent';
  if (days <= 7) return 'soon';
  return 'normal';
}

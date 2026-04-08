// pages/StudyStreak.js — Track consecutive study days

import React, { useState, useEffect } from 'react';
import { MdLocalFireDepartment, MdCheckCircle, MdEmojiEvents, MdCalendarToday } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { todayString, yesterdayString } from '../utils/dateHelpers';
import './StudyStreak.css';

const DEFAULT_STREAK = {
  current: 0,
  longest: 0,
  lastStudied: null,     // ISO date string YYYY-MM-DD
  studiedDays: [],       // Array of YYYY-MM-DD strings
};

function StudyStreak() {
  const [streak, setStreak] = useState(() => getStorage(KEYS.STREAK, DEFAULT_STREAK));

  // Save on every change
  useEffect(() => { setStorage(KEYS.STREAK, streak); }, [streak]);

  const today     = todayString();
  const yesterday = yesterdayString();

  const studiedToday     = streak.studiedDays.includes(today);
  const studiedYesterday = streak.studiedDays.includes(yesterday);

  /* ── Mark today as studied ─────────────────────────────── */
  const markStudied = () => {
    if (studiedToday) return;   // already marked

    let newCurrent;
    if (streak.lastStudied === yesterday) {
      // Continuing streak
      newCurrent = streak.current + 1;
    } else if (streak.lastStudied === today) {
      newCurrent = streak.current;
    } else {
      // Streak broken — reset
      newCurrent = 1;
    }

    const newLongest = Math.max(streak.longest, newCurrent);
    const newStudied = [...streak.studiedDays, today];

    setStreak({
      current: newCurrent,
      longest: newLongest,
      lastStudied: today,
      studiedDays: newStudied,
    });
  };

  /* ── Reset streak ──────────────────────────────────────── */
  const resetStreak = () => {
    if (!window.confirm('Reset all streak data? This cannot be undone.')) return;
    const reset = { ...DEFAULT_STREAK };
    setStreak(reset);
    setStorage(KEYS.STREAK, reset);
  };

  /* ── Last 14 days for the mini heatmap ─────────────────── */
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return d.toISOString().split('T')[0];
  });

  /* ── Flame size based on streak ────────────────────────── */
  const flameSize = Math.min(80, 40 + streak.current * 4);

  /* ── Motivational message ──────────────────────────────── */
  const motivation = () => {
    if (streak.current === 0)  return "Start your streak today! 🚀";
    if (streak.current < 3)    return "Keep it up! You're just getting started 💪";
    if (streak.current < 7)    return "Great consistency! Keep going 🔥";
    if (streak.current < 14)   return "You're on fire! One week+ streak! 🔥🔥";
    if (streak.current < 30)   return "Incredible dedication! You're unstoppable! 🔥🔥🔥";
    return "LEGENDARY streak! You're a study machine! 🏆";
  };

  return (
    <div>
      <div className="page-header">
        <h1>Study Streak Tracker</h1>
        <p>Build consistent study habits by tracking your daily progress.</p>
      </div>

      {/* ── Main streak display ─────────────────────────────── */}
      <div className="streak-hero card">
        <div className="streak-flame" style={{ fontSize: flameSize }}>
          🔥
        </div>
        <div className="streak-center">
          <p className="streak-number">{streak.current}</p>
          <p className="streak-label">day streak</p>
          <p className="streak-motivation">{motivation()}</p>
          {studiedToday ? (
            <div className="badge badge-success" style={{ marginTop: 12, fontSize: 13, padding: '6px 14px' }}>
              <MdCheckCircle /> Studied today ✓
            </div>
          ) : (
            <button className="btn btn-primary mark-btn" onClick={markStudied}>
              <MdLocalFireDepartment /> Mark Today as Studied
            </button>
          )}
        </div>
        <div className="streak-best">
          <MdEmojiEvents style={{ fontSize: 22, color: 'var(--warning)' }} />
          <p className="streak-best-num">{streak.longest}</p>
          <p className="streak-best-label">Best Streak</p>
        </div>
      </div>

      {/* ── Stats row ───────────────────────────────────────── */}
      <div className="grid-3" style={{ margin: '20px 0' }}>
        <div className="card streak-stat">
          <MdLocalFireDepartment style={{ fontSize: 22, color: 'var(--danger)' }} />
          <p className="streak-stat-val">{streak.current}</p>
          <p className="streak-stat-lbl">Current Streak</p>
        </div>
        <div className="card streak-stat">
          <MdEmojiEvents style={{ fontSize: 22, color: 'var(--warning)' }} />
          <p className="streak-stat-val">{streak.longest}</p>
          <p className="streak-stat-lbl">Longest Streak</p>
        </div>
        <div className="card streak-stat">
          <MdCalendarToday style={{ fontSize: 22, color: 'var(--accent)' }} />
          <p className="streak-stat-val">{streak.studiedDays.length}</p>
          <p className="streak-stat-lbl">Total Days Studied</p>
        </div>
      </div>

      {/* ── 14-day heatmap ──────────────────────────────────── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
          LAST 14 DAYS
        </h3>
        <div className="heatmap">
          {last14.map(day => {
            const studied = streak.studiedDays.includes(day);
            const isToday = day === today;
            const label   = new Date(day + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
            return (
              <div key={day} className="heatmap-cell-wrapper">
                <div
                  className={`heatmap-cell ${studied ? 'studied' : 'missed'} ${isToday ? 'is-today' : ''}`}
                  title={`${label} — ${studied ? 'Studied ✓' : 'Not studied'}`}
                >
                  {studied ? '🔥' : ''}
                </div>
                <span className="heatmap-label">
                  {new Date(day + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Reset ───────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <button className="btn btn-ghost" style={{ fontSize: 12, color: 'var(--text-muted)' }} onClick={resetStreak}>
          Reset Streak Data
        </button>
      </div>
    </div>
  );
}

export default StudyStreak;

// pages/ProgressTracker.js — Visual progress bars across all features

import React from 'react';
import { MdChecklist, MdFlag, MdMenuBook, MdLocalFireDepartment, MdTrendingUp } from 'react-icons/md';
import ProgressBar from '../components/ProgressBar';
import { getStorage, KEYS } from '../utils/storage';
import './ProgressTracker.css';

function ProgressTracker() {
  // Pull data from every feature
  const todos   = getStorage(KEYS.TODOS, []);
  const goals   = getStorage(KEYS.GOALS, []);
  const exams   = getStorage(KEYS.EXAMS, []);
  const streak  = getStorage(KEYS.STREAK, { current: 0, longest: 0 });
  const budget  = getStorage(KEYS.BUDGET, { income: [], expenses: [] });

  /* ── Computed stats ────────────────────────────────────── */
  const totalTodos     = todos.length;
  const doneTodos      = todos.filter(t => t.completed).length;
  const todoPct        = totalTodos ? Math.round((doneTodos / totalTodos) * 100) : 0;

  const totalGoals     = goals.length;
  const doneGoals      = goals.filter(g => g.completed).length;
  const goalPct        = totalGoals ? Math.round((doneGoals / totalGoals) * 100) : 0;

  const totalExams     = exams.length;
  const doneExams      = exams.filter(e => e.status === 'done').length;
  const examPct        = totalExams ? Math.round((doneExams / totalExams) * 100) : 0;

  const streakPct      = streak.longest > 0 ? Math.round((streak.current / streak.longest) * 100) : 0;

  const totalIncome    = budget.income.reduce((s, e) => s + e.amount, 0);
  const totalExpenses  = budget.expenses.reduce((s, e) => s + e.amount, 0);
  const savingPct      = totalIncome > 0 ? Math.max(0, Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)) : 0;

  // Short-term vs long-term goals
  const shortGoals = goals.filter(g => g.type === 'short');
  const longGoals  = goals.filter(g => g.type === 'long');
  const shortDone  = shortGoals.filter(g => g.completed).length;
  const longDone   = longGoals.filter(g => g.completed).length;

  const sections = [
    {
      icon: <MdChecklist />, label: 'Tasks Completed', color: 'accent',
      pct: todoPct, detail: `${doneTodos} / ${totalTodos} tasks done`,
    },
    {
      icon: <MdFlag />, label: 'Goals Achieved', color: 'success',
      pct: goalPct, detail: `${doneGoals} / ${totalGoals} goals completed`,
    },
    {
      icon: <MdMenuBook />, label: 'Exams / Assignments Done', color: 'warning',
      pct: examPct, detail: `${doneExams} / ${totalExams} items marked done`,
    },
    {
      icon: <MdLocalFireDepartment />, label: 'Study Streak (vs Best)', color: 'danger',
      pct: streakPct, detail: `Current: ${streak.current} days | Best: ${streak.longest} days`,
    },
    {
      icon: <MdTrendingUp />, label: 'Budget Savings Rate', color: 'info',
      pct: savingPct, detail: `Saving ₹${Math.max(0, totalIncome - totalExpenses).toLocaleString()} of ₹${totalIncome.toLocaleString()}`,
    },
  ];

  const COLOR_MAP = {
    accent:  'linear-gradient(90deg, #4f46e5, #818cf8)',
    success: 'linear-gradient(90deg, #10b981, #34d399)',
    warning: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
    danger:  'linear-gradient(90deg, #ef4444, #f87171)',
    info:    'linear-gradient(90deg, #3b82f6, #60a5fa)',
  };

  return (
    <div>
      <div className="page-header">
        <h1>Progress Tracker</h1>
        <p>A snapshot of all your academic progress in one place.</p>
      </div>

      {/* ── Overall score ───────────────────────────────────── */}
      <div className="card overall-card" style={{ marginBottom: 20 }}>
        <div className="overall-content">
          <div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>
              Overall Progress Score
            </p>
            <p className="overall-score">
              {Math.round((todoPct + goalPct + examPct) / 3)}%
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Average across tasks, goals & exams
            </p>
          </div>
          <div className="overall-ring">
            <svg width="90" height="90">
              <circle cx="45" cy="45" r="38" fill="none" stroke="var(--border)" strokeWidth="8" />
              <circle
                cx="45" cy="45" r="38"
                fill="none" stroke="var(--accent)" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 38}
                strokeDashoffset={2 * Math.PI * 38 * (1 - (todoPct + goalPct + examPct) / 300)}
                transform="rotate(-90 45 45)"
                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Progress sections ───────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {sections.map(s => (
          <div key={s.label} className="card progress-section">
            <div className="progress-section-header">
              <div className={`prog-icon prog-icon--${s.color}`}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="flex-between" style={{ marginBottom: 6 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</p>
                  <span className="badge badge-default">{s.pct}%</span>
                </div>
                <div
                  style={{
                    background: 'var(--bg-base)',
                    borderRadius: 100,
                    height: 10,
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: `${s.pct}%`,
                      height: '100%',
                      background: COLOR_MAP[s.color],
                      borderRadius: 100,
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 5 }}>{s.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Goal breakdown ──────────────────────────────────── */}
      {goals.length > 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>GOAL BREAKDOWN</h3>
          <div className="grid-2">
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>SHORT-TERM</p>
              <ProgressBar percent={shortGoals.length ? Math.round((shortDone / shortGoals.length) * 100) : 0} />
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{shortDone}/{shortGoals.length} done</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>LONG-TERM</p>
              <ProgressBar percent={longGoals.length ? Math.round((longDone / longGoals.length) * 100) : 0} color="var(--success)" />
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{longDone}/{longGoals.length} done</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProgressTracker;

// pages/Dashboard.js — Overview of all features

import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MdChecklist, MdTimer, MdAccountBalance, MdLocalFireDepartment,
  MdMenuBook, MdFlag, MdArrowForward, MdWarning
} from 'react-icons/md';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { getStorage, KEYS } from '../utils/storage';
import { daysUntil, formatDate } from '../utils/dateHelpers';
import './Dashboard.css';

function Dashboard() {
  // Read all relevant data from localStorage for summary
  const todos     = getStorage(KEYS.TODOS, []);
  const budget    = getStorage(KEYS.BUDGET, { income: [], expenses: [] });
  const exams     = getStorage(KEYS.EXAMS, []);
  const goals     = getStorage(KEYS.GOALS, []);
  const streak    = getStorage(KEYS.STREAK, { current: 0, longest: 0 });

  // Computed stats
  const totalTodos      = todos.length;
  const completedTodos  = todos.filter(t => t.completed).length;
  const todoPercent     = totalTodos ? Math.round((completedTodos / totalTodos) * 100) : 0;

  const totalIncome   = budget.income.reduce((s, i) => s + Number(i.amount), 0);
  const totalExpenses = budget.expenses.reduce((s, e) => s + Number(e.amount), 0);
  const balance       = totalIncome - totalExpenses;

  const urgentExams = exams.filter(e => {
    const d = daysUntil(e.deadline);
    return d >= 0 && d <= 3 && e.status !== 'done';
  });

  const completedGoals = goals.filter(g => g.completed).length;

  // Quick links panel
  const quickLinks = [
    { label: 'To-Do List',    icon: <MdChecklist />,      path: '/todo',     color: 'accent' },
    { label: 'Pomodoro',      icon: <MdTimer />,          path: '/pomodoro', color: 'warning' },
    { label: 'Exam Tracker',  icon: <MdMenuBook />,       path: '/exams',    color: 'danger' },
    { label: 'Goal Tracker',  icon: <MdFlag />,           path: '/goals',    color: 'success' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>Welcome back! 👋</h1>
        <p>Here's an overview of your academic progress.</p>
      </div>

      {/* ── Stat Cards ─────────────────────────────────────── */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard
          icon={<MdChecklist />}
          label="Tasks Done"
          value={`${completedTodos}/${totalTodos}`}
          color="accent"
          sub={`${todoPercent}% complete`}
        />
        <StatCard
          icon={<MdAccountBalance />}
          label="Balance"
          value={`₹${balance.toLocaleString()}`}
          color={balance >= 0 ? 'success' : 'danger'}
          sub="this month"
        />
        <StatCard
          icon={<MdLocalFireDepartment />}
          label="Study Streak"
          value={`${streak.current} days`}
          color="warning"
          sub={`Best: ${streak.longest} days`}
        />
        <StatCard
          icon={<MdFlag />}
          label="Goals Done"
          value={`${completedGoals}/${goals.length}`}
          color="success"
          sub="goals completed"
        />
      </div>

      {/* ── Main Row ────────────────────────────────────────── */}
      <div className="grid-2" style={{ marginBottom: 24 }}>

        {/* Task Progress */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: 16 }}>
            <h3 className="card-title">Task Progress</h3>
            <Link to="/todo" className="btn btn-secondary" style={{ fontSize: 12 }}>
              View All <MdArrowForward />
            </Link>
          </div>
          <ProgressBar percent={todoPercent} />
          <p style={{ marginTop: 12, fontSize: 12, color: 'var(--text-secondary)' }}>
            {completedTodos} of {totalTodos} tasks completed
          </p>
          {/* Recent tasks preview */}
          <div style={{ marginTop: 16 }}>
            {todos.slice(0, 4).map(todo => (
              <div key={todo.id} className="dashboard-task-item">
                <span className={`task-dot ${todo.completed ? 'done' : ''}`} />
                <span style={{
                  fontSize: 13,
                  color: todo.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  flex: 1
                }}>
                  {todo.text}
                </span>
              </div>
            ))}
            {todos.length === 0 && (
              <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>
                No tasks yet. Add some!
              </p>
            )}
          </div>
        </div>

        {/* Urgent Deadlines */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: 16 }}>
            <h3 className="card-title">⚠️ Urgent Deadlines</h3>
            <Link to="/exams" className="btn btn-secondary" style={{ fontSize: 12 }}>
              View All <MdArrowForward />
            </Link>
          </div>
          {urgentExams.length === 0 ? (
            <div className="empty-state">
              <p>🎉 No urgent deadlines!</p>
            </div>
          ) : (
            urgentExams.map(exam => {
              const d = daysUntil(exam.deadline);
              return (
                <div key={exam.id} className="urgent-item">
                  <MdWarning style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{exam.subject}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {exam.type} • {d === 0 ? 'Due Today!' : `${d} day${d !== 1 ? 's' : ''} left`}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── Quick Links ─────────────────────────────────────── */}
      <div className="card">
        <h3 className="card-title" style={{ marginBottom: 16 }}>Quick Access</h3>
        <div className="grid-4">
          {quickLinks.map(link => (
            <Link key={link.path} to={link.path} className={`quick-link quick-link--${link.color}`}>
              <span className="quick-link-icon">{link.icon}</span>
              <span>{link.label}</span>
              <MdArrowForward size={14} style={{ marginLeft: 'auto' }} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

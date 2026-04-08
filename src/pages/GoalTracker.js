// pages/GoalTracker.js — Track short-term & long-term goals

import React, { useState, useEffect } from 'react';
import { MdAdd, MdDelete, MdCheck, MdFlag, MdStar } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import ProgressBar from '../components/ProgressBar';
import './GoalTracker.css';

function GoalTracker() {
  const [goals, setGoals] = useState(() => getStorage(KEYS.GOALS, []));
  const [text, setText]   = useState('');
  const [type, setType]   = useState('short');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => { setStorage(KEYS.GOALS, goals); }, [goals]);

  /* ── Add ───────────────────────────────────────────────── */
  const addGoal = () => {
    if (!text.trim()) return;
    setGoals(prev => [...prev, {
      id: Date.now(),
      text: text.trim(),
      type,
      completed: false,
      createdAt: new Date().toISOString(),
    }]);
    setText('');
  };

  const toggleGoal  = (id) => setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  const deleteGoal  = (id) => setGoals(prev => prev.filter(g => g.id !== id));

  /* ── Stats ─────────────────────────────────────────────── */
  const short      = goals.filter(g => g.type === 'short');
  const long       = goals.filter(g => g.type === 'long');
  const shortDone  = short.filter(g => g.completed).length;
  const longDone   = long.filter(g => g.completed).length;
  const shortPct   = short.length ? Math.round((shortDone / short.length) * 100) : 0;
  const longPct    = long.length  ? Math.round((longDone  / long.length)  * 100) : 0;

  const filtered = goals.filter(g => {
    if (activeTab === 'short') return g.type === 'short';
    if (activeTab === 'long')  return g.type === 'long';
    if (activeTab === 'done')  return g.completed;
    return true;
  });

  return (
    <div>
      <div className="page-header">
        <h1>Goal Tracker</h1>
        <p>Set and achieve your short-term and long-term academic goals.</p>
      </div>

      {/* ── Progress overview ───────────────────────────────── */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card goal-progress-card short">
          <div className="flex-gap" style={{ marginBottom: 10 }}>
            <MdFlag style={{ color: 'var(--accent)', fontSize: 18 }} />
            <span style={{ fontSize: 13, fontWeight: 700 }}>Short-Term Goals</span>
          </div>
          <ProgressBar percent={shortPct} />
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            {shortDone} of {short.length} completed ({shortPct}%)
          </p>
        </div>
        <div className="card goal-progress-card long">
          <div className="flex-gap" style={{ marginBottom: 10 }}>
            <MdStar style={{ color: 'var(--warning)', fontSize: 18 }} />
            <span style={{ fontSize: 13, fontWeight: 700 }}>Long-Term Goals</span>
          </div>
          <ProgressBar percent={longPct} color="linear-gradient(90deg, var(--warning), #fbbf24)" />
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            {longDone} of {long.length} completed ({longPct}%)
          </p>
        </div>
      </div>

      {/* ── Add goal ────────────────────────────────────────── */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--text-secondary)' }}>ADD NEW GOAL</h3>
        <div className="input-group">
          <input
            className="input"
            style={{ flex: 1 }}
            placeholder="e.g. Complete React project by May"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addGoal()}
          />
          <div className="type-selector">
            {['short', 'long'].map(t => (
              <button
                key={t}
                className={`type-btn ${type === t ? 'active' : ''}`}
                onClick={() => setType(t)}
              >
                {t === 'short' ? '⚡ Short' : '🌟 Long'}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={addGoal}><MdAdd /> Add</button>
        </div>
      </div>

      {/* ── Filter tabs ──────────────────────────────────────── */}
      <div className="filter-tabs" style={{ marginBottom: 14 }}>
        {['all', 'short', 'long', 'done'].map(tab => (
          <button key={tab} className={`filter-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab === 'all' ? 'All' : tab === 'short' ? '⚡ Short-Term' : tab === 'long' ? '🌟 Long-Term' : '✅ Done'}
          </button>
        ))}
      </div>

      {/* ── Goals list ───────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && <div className="empty-state card"><p>No goals here. Start adding!</p></div>}
        {filtered.map(goal => (
          <div key={goal.id} className={`card goal-item ${goal.completed ? 'goal-done' : ''} goal-${goal.type}`}>
            <button className={`goal-check ${goal.completed ? 'checked' : ''}`} onClick={() => toggleGoal(goal.id)}>
              {goal.completed && <MdCheck size={13} />}
            </button>
            <div className="goal-content">
              <p className={`goal-text ${goal.completed ? 'done' : ''}`}>{goal.text}</p>
              <span className={`badge ${goal.type === 'short' ? 'badge-info' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                {goal.type === 'short' ? '⚡ Short-term' : '🌟 Long-term'}
              </span>
            </div>
            <button className="btn btn-danger btn-icon" onClick={() => deleteGoal(goal.id)}>
              <MdDelete size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GoalTracker;

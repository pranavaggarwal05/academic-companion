// pages/PomodoroTimer.js — 25/5 Pomodoro timer with start, pause, reset

import React, { useState, useEffect, useRef } from 'react';
import { MdPlayArrow, MdPause, MdReplay, MdTimer } from 'react-icons/md';
import './PomodoroTimer.css';

const WORK_SECONDS  = 25 * 60;
const BREAK_SECONDS = 5  * 60;

function PomodoroTimer() {
  const [mode, setMode]       = useState('work');    // 'work' | 'break'
  const [seconds, setSeconds] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  /* ── Countdown tick ────────────────────────────────────── */
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            // Auto-switch mode
            if (mode === 'work') {
              setSessions(s => s + 1);
              setMode('break');
              setSeconds(BREAK_SECONDS);
            } else {
              setMode('work');
              setSeconds(WORK_SECONDS);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  const start = () => setRunning(true);
  const pause = () => { setRunning(false); clearInterval(intervalRef.current); };
  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setMode('work');
    setSeconds(WORK_SECONDS);
  };

  /* ── Format mm:ss ──────────────────────────────────────── */
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  /* ── Progress arc ──────────────────────────────────────── */
  const total    = mode === 'work' ? WORK_SECONDS : BREAK_SECONDS;
  const progress = (total - seconds) / total;
  const radius   = 90;
  const circ     = 2 * Math.PI * radius;
  const offset   = circ * (1 - progress);

  return (
    <div>
      <div className="page-header">
        <h1>Pomodoro Timer</h1>
        <p>Stay focused with 25-minute work sessions and 5-minute breaks.</p>
      </div>

      <div className="pomodoro-layout">
        {/* ── Timer Card ───────────────────────────────────── */}
        <div className={`card pomodoro-card ${mode}`}>
          {/* Mode tabs */}
          <div className="mode-tabs">
            <button
              className={`mode-tab ${mode === 'work' ? 'active' : ''}`}
              onClick={() => { setMode('work'); setSeconds(WORK_SECONDS); setRunning(false); }}
            >
              Focus
            </button>
            <button
              className={`mode-tab ${mode === 'break' ? 'active' : ''}`}
              onClick={() => { setMode('break'); setSeconds(BREAK_SECONDS); setRunning(false); }}
            >
              Break
            </button>
          </div>

          {/* SVG circular progress */}
          <div className="timer-circle-container">
            <svg width="220" height="220" className="timer-svg">
              {/* Background ring */}
              <circle cx="110" cy="110" r={radius} className="ring-bg" />
              {/* Progress ring */}
              <circle
                cx="110" cy="110" r={radius}
                className={`ring-fill ${mode}`}
                strokeDasharray={circ}
                strokeDashoffset={offset}
                transform="rotate(-90 110 110)"
              />
            </svg>
            {/* Time display overlaid in the circle */}
            <div className="timer-display">
              <span className="timer-time">{mm}:{ss}</span>
              <span className="timer-mode-label">
                {mode === 'work' ? '🎯 Focus Time' : '☕ Break Time'}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="timer-controls">
            {!running ? (
              <button className="btn btn-primary timer-btn" onClick={start}>
                <MdPlayArrow size={22} /> Start
              </button>
            ) : (
              <button className="btn btn-ghost timer-btn" onClick={pause}>
                <MdPause size={22} /> Pause
              </button>
            )}
            <button className="btn btn-ghost btn-icon" onClick={reset} title="Reset">
              <MdReplay size={18} />
            </button>
          </div>
        </div>

        {/* ── Right Panel ──────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Session counter */}
          <div className="card">
            <div className="flex-gap" style={{ marginBottom: 10 }}>
              <MdTimer size={18} style={{ color: 'var(--accent)' }} />
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Session Stats</h3>
            </div>
            <p className="session-count">{sessions}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>focus sessions today</p>
            <div className="session-dots">
              {Array.from({ length: Math.min(sessions, 8) }).map((_, i) => (
                <span key={i} className="session-dot" />
              ))}
            </div>
          </div>

          {/* How it Works — clean table format */}
          <div className="card">
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
              HOW IT WORKS
            </h3>
            <table className="how-table">
              <thead>
                <tr>
                  <th>Step</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { step: 1, desc: 'Choose a task you want to work on' },
                  { step: 2, desc: 'Start the 25-minute focus timer' },
                  { step: 3, desc: 'Work until the timer rings 🔔' },
                  { step: 4, desc: 'Take a 5-minute short break ☕' },
                  { step: 5, desc: 'Repeat 4 times, then take a long break' },
                ].map(row => (
                  <tr key={row.step}>
                    <td>
                      <span className="step-num">{row.step}</span>
                    </td>
                    <td>{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PomodoroTimer;

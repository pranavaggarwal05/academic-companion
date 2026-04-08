// pages/LoginPage.js
// VIT Student Login Page
// - Email must match: firstname.lastname2024@vitstudent.ac.in
// - Password must equal the username portion (before @)

import React, { useState } from 'react';
import { MdSchool, MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdLogin } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

// Regex: allows firstname.lastname followed by 4 digits, then @vitstudent.ac.in
// Examples: riya.chopra2024@vitstudent.ac.in  |  pranav.aggarwal2024@vitstudent.ac.in
const VIT_EMAIL_REGEX = /^[a-z]+\.[a-z]+\d{4}@vitstudent\.ac\.in$/;

function LoginPage() {
  const { login } = useAuth();

  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [showPassword, setShowPw]   = useState(false);
  const [emailError, setEmailError] = useState('');
  const [pwError, setPwError]       = useState('');
  const [loading, setLoading]       = useState(false);

  /* ── Real-time email validation ────────────────────────── */
  const handleEmailChange = (e) => {
    const val = e.target.value.toLowerCase();
    setEmail(val);
    // Clear error while typing; only show after blur or submit
    if (emailError) setEmailError('');
  };

  const validateEmail = () => {
    if (!email) { setEmailError('Email is required'); return false; }
    if (!VIT_EMAIL_REGEX.test(email)) {
      setEmailError('Invalid VIT email format. Use: firstname.lastname2024@vitstudent.ac.in');
      return false;
    }
    setEmailError('');
    return true;
  };

  /* ── Submit handler ────────────────────────────────────── */
  const handleSubmit = (e) => {
    e.preventDefault();
    setPwError('');

    const emailOk = validateEmail();
    if (!emailOk) return;

    // Password must equal the username part of the email (before @)
    const expectedPassword = email.split('@')[0];
    if (password !== expectedPassword) {
      setPwError('Incorrect password. Hint: your password is your VIT username.');
      return;
    }

    // Simulate a brief loading state for polish
    setLoading(true);
    setTimeout(() => {
      login(email);   // saves to context + localStorage → App re-renders to show app
      setLoading(false);
    }, 600);
  };

  return (
    <div className="login-page">
      {/* ── Left decorative panel ───────────────────────────── */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-brand-icon"><MdSchool /></div>
          <h1 className="login-brand-name">Academic Companion</h1>
          <p className="login-brand-sub">Your personal student productivity hub</p>
        </div>
        <ul className="login-features">
          {[
            '📋 To-Do List & Task Manager',
            '⏱️ Pomodoro Focus Timer',
            '💰 Budget Planner',
            '📅 Calendar & Reminders',
            '📊 Progress Tracker',
            '📚 Exam & Goal Tracker',
            '🔥 Study Streak',
          ].map(f => <li key={f}>{f}</li>)}
        </ul>
      </div>

      {/* ── Right login form ────────────────────────────────── */}
      <div className="login-right">
        <div className="login-card">
          <div className="login-card-header">
            <div className="login-card-icon"><MdSchool /></div>
            <h2>Welcome Back!</h2>
            <p>Sign in with your VIT student credentials</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>

            {/* ── Email field ─────────────────────────────────── */}
            <div className="form-group">
              <label htmlFor="email">VIT Email</label>
              <div className={`input-icon-wrap ${emailError ? 'has-error' : ''}`}>
                <MdEmail className="field-icon" />
                <input
                  id="email"
                  type="email"
                  className="input login-input"
                  placeholder="firstname.lastname2024@vitstudent.ac.in"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={validateEmail}
                  autoComplete="email"
                />
              </div>
              {emailError && (
                <p className="field-error">{emailError}</p>
              )}
              <p className="field-hint">Format: firstname.lastname2024@vitstudent.ac.in</p>
            </div>

            {/* ── Password field ──────────────────────────────── */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className={`input-icon-wrap ${pwError ? 'has-error' : ''}`}>
                <MdLock className="field-icon" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input login-input"
                  placeholder="Your VIT username (before @)"
                  value={password}
                  onChange={e => { setPassword(e.target.value); if (pwError) setPwError(''); }}
                  autoComplete="current-password"
                />
                {/* Show/hide password toggle */}
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShowPw(p => !p)}
                  tabIndex={-1}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
              {pwError && <p className="field-error">{pwError}</p>}
              <p className="field-hint">Your password is your email username </p>
            </div>

            {/* ── Submit ──────────────────────────────────────── */}
            <button
              type="submit"
              className="btn btn-primary login-submit"
              disabled={loading}
            >
              {loading ? (
                <span className="login-spinner" />
              ) : (
                <><MdLogin /> Sign In</>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default LoginPage;

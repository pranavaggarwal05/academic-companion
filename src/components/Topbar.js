// components/Topbar.js — Top header bar with page title + dark mode toggle

import React from 'react';
import { useLocation } from 'react-router-dom';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';
import './Topbar.css';

// Map routes to page titles
const PAGE_TITLES = {
  '/':          'Dashboard',
  '/todo':      'To-Do List',
  '/pomodoro':  'Pomodoro Timer',
  '/budget':    'Budget Planner',
  '/calendar':  'Calendar',
  '/reminders': 'Schedule Reminders',
  '/progress':  'Progress Tracker',
  '/exams':     'Exam & Assignment Tracker',
  '/goals':     'Goal Tracker',
  '/streak':    'Study Streak Tracker',
};

function Topbar() {
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'Academic Companion';

  return (
    <header className="topbar">
      {/* Current page name */}
      <h2 className="topbar-title">{title}</h2>

      <div className="topbar-actions">
        {/* Dark / Light mode toggle */}
        <button
          className="btn btn-ghost btn-icon"
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
        </button>
      </div>
    </header>
  );
}

export default Topbar;

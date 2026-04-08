// App.js — Root component with routing setup and authentication gate

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
// HashRouter uses URL hashes (#/todo, #/pomodoro) instead of real paths.
// This is required for GitHub Pages because it cannot handle deep URL routing.
// URLs will look like: https://yourname.github.io/academic-companion/#/todo
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Pages
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import TodoList from './pages/TodoList';
import PomodoroTimer from './pages/PomodoroTimer';
import BudgetPlanner from './pages/BudgetPlanner';
import CalendarPage from './pages/CalendarPage';
import ScheduleReminder from './pages/ScheduleReminder';
import ProgressTracker from './pages/ProgressTracker';
import ExamTracker from './pages/ExamTracker';
import GoalTracker from './pages/GoalTracker';
import StudyStreak from './pages/StudyStreak';

import './App.css';

/**
 * AppShell — shown only when the user is logged in.
 * Contains the sidebar, topbar, and all page routes.
 */
function AppShell() {
  return (
    <div className="app-container">
      {/* Left navigation sidebar (includes logout button) */}
      <Sidebar />

      {/* Main content area */}
      <div className="main-content">
        <Topbar />
        <div className="page-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/todo" element={<TodoList />} />
            <Route path="/pomodoro" element={<PomodoroTimer />} />
            <Route path="/budget" element={<BudgetPlanner />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/reminders" element={<ScheduleReminder />} />
            <Route path="/progress" element={<ProgressTracker />} />
            <Route path="/exams" element={<ExamTracker />} />
            <Route path="/goals" element={<GoalTracker />} />
            <Route path="/streak" element={<StudyStreak />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

/**
 * AuthGate — decides what to render based on login state.
 * If no user → show LoginPage.
 * If user is logged in → show the full AppShell.
 * This avoids needing a protected-route wrapper; it's simple and beginner-friendly.
 */
function AuthGate() {
  const { user } = useAuth();
  return user ? <AppShell /> : <LoginPage />;
}

function App() {
  return (
    // ThemeProvider wraps everything so dark mode works globally
    <ThemeProvider>
      {/* AuthProvider makes login state available to all children */}
      <AuthProvider>
        <Router>
          {/* AuthGate shows Login or the App depending on auth state */}
          <AuthGate />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

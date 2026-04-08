// components/Sidebar.js — Navigation sidebar with all page links

import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MdDashboard, MdChecklist, MdTimer, MdAccountBalance,
  MdCalendarMonth, MdNotifications, MdBarChart,
  MdMenuBook, MdFlag, MdLocalFireDepartment, MdSchool, MdLogout, MdPerson
} from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

// Navigation items: label, icon, and route path
const NAV_ITEMS = [
  { label: 'Dashboard',     icon: <MdDashboard />,      path: '/' },
  { label: 'To-Do List',    icon: <MdChecklist />,      path: '/todo' },
  { label: 'Pomodoro',      icon: <MdTimer />,          path: '/pomodoro' },
  { label: 'Budget',        icon: <MdAccountBalance />, path: '/budget' },
  { label: 'Calendar',      icon: <MdCalendarMonth />,  path: '/calendar' },
  { label: 'Reminders',     icon: <MdNotifications />,  path: '/reminders' },
  { label: 'Progress',      icon: <MdBarChart />,       path: '/progress' },
  { label: 'Exam Tracker',  icon: <MdMenuBook />,       path: '/exams' },
  { label: 'Goals',         icon: <MdFlag />,           path: '/goals' },
  { label: 'Study Streak',  icon: <MdLocalFireDepartment />,      path: '/streak' },
];

function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      {/* Brand/Logo area */}
      <div className="sidebar-brand">
        <div className="brand-icon"><MdSchool /></div>
        <div className="brand-text">
          <span className="brand-name">Academic</span>
          <span className="brand-sub">Companion</span>
        </div>
      </div>

      {/* Navigation links */}
      <nav className="sidebar-nav">
        <p className="nav-section-label">MENU</p>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}   /* "end" prevents "/" matching all routes */
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item--active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logged-in user info + Logout */}
      <div className="sidebar-footer">
        {user && (
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              <MdPerson size={16} />
            </div>
            <div className="sidebar-user-info">
              {/* Show the username portion (before @) */}
              <p className="sidebar-user-name" title={user.username}>{user.username}</p>
              <p className="sidebar-user-email" title={user.email}>{user.email}</p>
            </div>
          </div>
        )}
        <button className="logout-btn" onClick={logout} title="Log out">
          <MdLogout size={15} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

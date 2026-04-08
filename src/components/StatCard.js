// components/StatCard.js — Reusable stat summary card for Dashboard

import React from 'react';
import './StatCard.css';

function StatCard({ icon, label, value, color = 'accent', sub }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
        {sub && <p className="stat-sub">{sub}</p>}
      </div>
    </div>
  );
}

export default StatCard;

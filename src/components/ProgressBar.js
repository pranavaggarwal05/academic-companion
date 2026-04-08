// components/ProgressBar.js — Reusable animated progress bar

import React from 'react';

function ProgressBar({ percent = 0, color = 'var(--accent)', height = 8, showLabel = true }) {
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));

  return (
    <div>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{clamped}%</span>
        </div>
      )}
      <div
        style={{
          background: 'var(--bg-base)',
          borderRadius: 100,
          height,
          overflow: 'hidden',
          border: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: '100%',
            background: color,
            borderRadius: 100,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;

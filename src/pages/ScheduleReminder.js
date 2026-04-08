// pages/ScheduleReminder.js — Add reminders with date & time, show upcoming

import React, { useState, useEffect } from 'react';
import { MdAdd, MdDelete, MdNotifications, MdAlarm } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { daysUntil, formatDate, formatTime } from '../utils/dateHelpers';
import './ScheduleReminder.css';

function ScheduleReminder() {
  const [reminders, setReminders] = useState(() => getStorage(KEYS.REMINDERS, []));
  const [title, setTitle]   = useState('');
  const [date, setDate]     = useState('');
  const [time, setTime]     = useState('');
  const [note, setNote]     = useState('');

  useEffect(() => { setStorage(KEYS.REMINDERS, reminders); }, [reminders]);

  /* ── Add ───────────────────────────────────────────────── */
  const addReminder = () => {
    if (!title.trim() || !date || !time) return;
    const reminder = {
      id: Date.now(),
      title: title.trim(),
      date,
      time,
      note: note.trim(),
      datetime: new Date(`${date}T${time}`).toISOString(),
    };
    setReminders(prev => [...prev, reminder].sort((a, b) => new Date(a.datetime) - new Date(b.datetime)));
    setTitle(''); setDate(''); setTime(''); setNote('');
  };

  const deleteReminder = (id) => setReminders(prev => prev.filter(r => r.id !== id));

  /* ── Categorise ────────────────────────────────────────── */
  const now = new Date();
  const upcoming = reminders.filter(r => new Date(r.datetime) >= now);
  const past     = reminders.filter(r => new Date(r.datetime) < now);

  const urgencyClass = (r) => {
    const d = daysUntil(r.date);
    if (d < 0)  return 'past';
    if (d === 0) return 'today';
    if (d <= 1) return 'urgent';
    return 'normal';
  };

  const ReminderCard = ({ r }) => {
    const urg = urgencyClass(r);
    const d   = daysUntil(r.date);
    return (
      <div className={`reminder-card ${urg}`}>
        <div className="reminder-icon">
          {urg === 'today' || urg === 'urgent' ? <MdAlarm /> : <MdNotifications />}
        </div>
        <div className="reminder-body">
          <p className="reminder-title">{r.title}</p>
          <p className="reminder-meta">
            {formatDate(r.date)} at {r.time}
            {d === 0 ? ' • Today!' : d > 0 ? ` • in ${d} day${d !== 1 ? 's' : ''}` : ' • Past'}
          </p>
          {r.note && <p className="reminder-note">{r.note}</p>}
        </div>
        <button className="btn btn-danger btn-icon" onClick={() => deleteReminder(r.id)}>
          <MdDelete size={14} />
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="page-header">
        <h1>Schedule Reminders</h1>
        <p>Never miss an important event or deadline.</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* ── Add form ─────────────────────────────────────── */}
        <div className="card">
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
            ADD REMINDER
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="form-group">
              <label>Title</label>
              <input className="input" placeholder="e.g. Submit assignment" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label>Date</label>
                <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input className="input" type="time" value={time} onChange={e => setTime(e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label>Note (optional)</label>
              <textarea className="textarea" placeholder="Any extra details..." value={note} onChange={e => setNote(e.target.value)} rows={2} />
            </div>
            <button className="btn btn-primary" onClick={addReminder}>
              <MdAdd /> Set Reminder
            </button>
          </div>
        </div>

        {/* ── Reminders list ───────────────────────────────── */}
        <div>
          <div style={{ marginBottom: 14 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-secondary)' }}>
              UPCOMING ({upcoming.length})
            </h3>
            {upcoming.length === 0 ? (
              <div className="empty-state card"><p>No upcoming reminders.</p></div>
            ) : upcoming.map(r => <ReminderCard key={r.id} r={r} />)}
          </div>
          {past.length > 0 && (
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: 'var(--text-muted)' }}>
                PAST ({past.length})
              </h3>
              {past.map(r => <ReminderCard key={r.id} r={r} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ScheduleReminder;

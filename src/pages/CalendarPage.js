// pages/CalendarPage.js — Monthly calendar with highlighted dates

import React, { useState } from 'react';
import { MdChevronLeft, MdChevronRight, MdAdd, MdDelete } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { isSameDay } from '../utils/dateHelpers';
import './CalendarPage.css';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function CalendarPage() {
  const today = new Date();
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [highlights, setHighlights] = useState(() => getStorage(KEYS.HIGHLIGHTED_DATES, []));
  const [selected, setSelected]     = useState(null);
  const [eventLabel, setEventLabel] = useState('');

  const save = (data) => { setHighlights(data); setStorage(KEYS.HIGHLIGHTED_DATES, data); };

  /* ── Build calendar grid ───────────────────────────────── */
  const firstDay = new Date(current.year, current.month, 1).getDay();
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(current.year, current.month, d));

  /* ── Nav ───────────────────────────────────────────────── */
  const prev = () => setCurrent(c => {
    const m = c.month === 0 ? 11 : c.month - 1;
    const y = c.month === 0 ? c.year - 1 : c.year;
    return { year: y, month: m };
  });
  const next = () => setCurrent(c => {
    const m = c.month === 11 ? 0 : c.month + 1;
    const y = c.month === 11 ? c.year + 1 : c.year;
    return { year: y, month: m };
  });

  /* ── Events for a date ─────────────────────────────────── */
  const eventsOn = (date) => date ? highlights.filter(h => isSameDay(h.date, date)) : [];

  const addEvent = () => {
    if (!selected || !eventLabel.trim()) return;
    const entry = { id: Date.now(), date: selected.toISOString(), label: eventLabel.trim() };
    save([...highlights, entry]);
    setEventLabel('');
  };

  const deleteEvent = (id) => save(highlights.filter(h => h.id !== id));

  /* ── Selected date events ──────────────────────────────── */
  const selectedEvents = selected ? eventsOn(selected) : [];

  return (
    <div>
      <div className="page-header">
        <h1>Calendar</h1>
        <p>View your month and mark important dates.</p>
      </div>

      <div className="calendar-layout">
        {/* ── Calendar Grid ────────────────────────────────── */}
        <div className="card calendar-card">
          {/* Month nav */}
          <div className="cal-header">
            <button className="btn btn-ghost btn-icon" onClick={prev}><MdChevronLeft /></button>
            <h2 className="cal-title">{MONTHS[current.month]} {current.year}</h2>
            <button className="btn btn-ghost btn-icon" onClick={next}><MdChevronRight /></button>
          </div>

          {/* Day names */}
          <div className="cal-grid">
            {DAYS.map(d => <div key={d} className="cal-day-name">{d}</div>)}
            {cells.map((date, idx) => {
              if (!date) return <div key={`empty-${idx}`} />;
              const isToday   = isSameDay(date, today);
              const isSel     = selected && isSameDay(date, selected);
              const hasEvents = eventsOn(date).length > 0;
              return (
                <div
                  key={date.toString()}
                  className={`cal-cell ${isToday ? 'today' : ''} ${isSel ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}`}
                  onClick={() => setSelected(date)}
                >
                  <span className="cal-date">{date.getDate()}</span>
                  {hasEvents && <span className="event-dot" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Events Panel ─────────────────────────────────── */}
        <div className="card events-panel">
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
            {selected
              ? `EVENTS — ${selected.toLocaleDateString('en-US',{ month:'short', day:'numeric', year:'numeric' })}`
              : 'SELECT A DATE'}
          </h3>
          {selected ? (
            <>
              <div className="input-group" style={{ marginBottom: 14 }}>
                <input
                  className="input"
                  placeholder="Add event / note..."
                  value={eventLabel}
                  onChange={e => setEventLabel(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addEvent()}
                  style={{ flex: 1 }}
                />
                <button className="btn btn-primary btn-icon" onClick={addEvent}><MdAdd /></button>
              </div>
              {selectedEvents.length === 0 ? (
                <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: 16 }}>
                  No events for this day.
                </p>
              ) : (
                selectedEvents.map(ev => (
                  <div key={ev.id} className="event-item">
                    <span className="event-bullet">•</span>
                    <span style={{ flex: 1, fontSize: 13 }}>{ev.label}</span>
                    <button className="btn btn-danger btn-icon" onClick={() => deleteEvent(ev.id)}>
                      <MdDelete size={13} />
                    </button>
                  </div>
                ))
              )}
            </>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: 24 }}>
              Click any date to view or add events.
            </p>
          )}

          {/* Upcoming events list */}
          <hr className="divider" style={{ marginTop: 20 }} />
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>ALL UPCOMING EVENTS</p>
          {highlights
            .filter(h => new Date(h.date) >= new Date(today.getFullYear(), today.getMonth(), today.getDate()))
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 6)
            .map(h => (
              <div key={h.id} className="event-item">
                <span className="event-date-pill">
                  {new Date(h.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <span style={{ flex: 1, fontSize: 12 }}>{h.label}</span>
              </div>
            ))}
          {highlights.length === 0 && (
            <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>No events added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CalendarPage;

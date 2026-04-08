// pages/ExamTracker.js — Track exams & assignments with urgency highlighting

import React, { useState, useEffect } from 'react';
import { MdAdd, MdDelete, MdEdit, MdCheck } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { daysUntil, formatDate, getUrgency } from '../utils/dateHelpers';
import './ExamTracker.css';

const STATUS_OPTIONS = ['pending', 'in-progress', 'done'];
const TYPE_OPTIONS   = ['Exam', 'Assignment', 'Quiz', 'Project', 'Presentation', 'Lab'];

function ExamTracker() {
  const [items, setItems] = useState(() => getStorage(KEYS.EXAMS, []));
  const [form, setForm]   = useState({ subject: '', type: 'Exam', deadline: '', notes: '', status: 'pending' });
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => { setStorage(KEYS.EXAMS, items); }, [items]);

  const updateForm = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  /* ── Add / Update ──────────────────────────────────────── */
  const submit = () => {
    if (!form.subject.trim() || !form.deadline) return;
    if (editId) {
      setItems(prev => prev.map(i => i.id === editId ? { ...i, ...form } : i));
      setEditId(null);
    } else {
      setItems(prev => [...prev, { id: Date.now(), ...form }]);
    }
    setForm({ subject: '', type: 'Exam', deadline: '', notes: '', status: 'pending' });
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setForm({ subject: item.subject, type: item.type, deadline: item.deadline, notes: item.notes || '', status: item.status });
  };

  const deleteItem  = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const markDone    = (id) => setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'done' } : i));

  /* ── Filter ────────────────────────────────────────────── */
  const filtered = items.filter(i => {
    if (filter === 'pending')  return i.status !== 'done';
    if (filter === 'done')     return i.status === 'done';
    if (filter === 'urgent')   return ['urgent', 'today', 'overdue'].includes(getUrgency(i.deadline)) && i.status !== 'done';
    return true;
  }).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const URGENCY_BADGE = {
    overdue: 'badge-danger',
    today:   'badge-warning',
    urgent:  'badge-warning',
    soon:    'badge-info',
    normal:  'badge-default',
  };
  const URGENCY_LABEL = {
    overdue: 'Overdue',
    today:   'Due Today',
    urgent:  'Urgent',
    soon:    'Soon',
    normal:  'On Track',
  };

  return (
    <div>
      <div className="page-header">
        <h1>Exam & Assignment Tracker</h1>
        <p>Keep track of all your academic submissions and exams.</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: 20 }}>
        {/* ── Form ─────────────────────────────────────────── */}
        <div className="card">
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
            {editId ? 'EDIT ITEM' : 'ADD NEW ITEM'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="form-group">
              <label>Subject / Title</label>
              <input className="input" placeholder="e.g. Data Structures Final" value={form.subject} onChange={e => updateForm('subject', e.target.value)} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label>Type</label>
                <select className="select" value={form.type} onChange={e => updateForm('type', e.target.value)}>
                  {TYPE_OPTIONS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select className="select" value={form.status} onChange={e => updateForm('status', e.target.value)}>
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Deadline</label>
              <input className="input" type="date" value={form.deadline} onChange={e => updateForm('deadline', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Notes (optional)</label>
              <textarea className="textarea" rows={2} value={form.notes} onChange={e => updateForm('notes', e.target.value)} placeholder="Chapters covered, submission link..." />
            </div>
            <button className="btn btn-primary" onClick={submit}>
              <MdAdd /> {editId ? 'Update Item' : 'Add Item'}
            </button>
            {editId && (
              <button className="btn btn-ghost" onClick={() => { setEditId(null); setForm({ subject: '', type: 'Exam', deadline: '', notes: '', status: 'pending' }); }}>
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* ── Summary ──────────────────────────────────────── */}
        <div>
          <div className="grid-2" style={{ marginBottom: 14 }}>
            {[
              { label: 'Total',   value: items.length,                            color: 'default' },
              { label: 'Pending', value: items.filter(i => i.status !== 'done').length, color: 'warning' },
              { label: 'Done',    value: items.filter(i => i.status === 'done').length, color: 'success' },
              { label: 'Urgent',  value: items.filter(i => ['urgent','today','overdue'].includes(getUrgency(i.deadline)) && i.status !== 'done').length, color: 'danger' },
            ].map(s => (
              <div key={s.label} className={`card exam-stat exam-stat--${s.color}`}>
                <p className="exam-stat-value">{s.value}</p>
                <p className="exam-stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Filter + list ───────────────────────────────────── */}
      <div className="filter-tabs" style={{ marginBottom: 14 }}>
        {['all','pending','urgent','done'].map(f => (
          <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && <div className="empty-state card"><p>No items here.</p></div>}
        {filtered.map(item => {
          const urg = getUrgency(item.deadline);
          const d   = daysUntil(item.deadline);
          return (
            <div key={item.id} className={`card exam-item ${urg !== 'normal' && item.status !== 'done' ? `exam-item--${urg}` : ''} ${item.status === 'done' ? 'exam-item--done' : ''}`}>
              <div className="exam-item-main">
                <div className="exam-item-header">
                  <span className="exam-subject">{item.subject}</span>
                  <span className={`badge ${URGENCY_BADGE[urg]}`}>{URGENCY_LABEL[urg]}</span>
                  <span className={`badge ${item.status === 'done' ? 'badge-success' : item.status === 'in-progress' ? 'badge-info' : 'badge-default'}`}>
                    {item.status}
                  </span>
                  <span className="badge badge-default">{item.type}</span>
                </div>
                <p className="exam-deadline">
                  📅 {formatDate(item.deadline)} {item.status !== 'done' && (d >= 0 ? `• ${d === 0 ? 'Today!' : `${d} day${d !== 1 ? 's' : ''} left`}` : '• OVERDUE')}
                </p>
                {item.notes && <p className="exam-notes">{item.notes}</p>}
              </div>
              <div className="exam-item-actions">
                {item.status !== 'done' && (
                  <button className="btn btn-success btn-icon" onClick={() => markDone(item.id)} title="Mark Done"><MdCheck /></button>
                )}
                <button className="btn btn-ghost btn-icon" onClick={() => startEdit(item)} title="Edit"><MdEdit /></button>
                <button className="btn btn-danger btn-icon" onClick={() => deleteItem(item.id)} title="Delete"><MdDelete /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExamTracker;

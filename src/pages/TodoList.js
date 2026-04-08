// pages/TodoList.js — Add, edit, delete, complete tasks

import React, { useState, useEffect } from 'react';
import { MdAdd, MdEdit, MdDelete, MdCheck, MdClose } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import ProgressBar from '../components/ProgressBar';
import './TodoList.css';

function TodoList() {
  const [todos, setTodos]       = useState(() => getStorage(KEYS.TODOS, []));
  const [input, setInput]       = useState('');
  const [priority, setPriority] = useState('medium');
  const [editId, setEditId]     = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter]     = useState('all');

  // Persist to localStorage on every change
  useEffect(() => {
    setStorage(KEYS.TODOS, todos);
  }, [todos]);

  /* ── Add new task ──────────────────────────────────────── */
  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setInput('');
    setPriority('medium');
  };

  /* ── Toggle complete ───────────────────────────────────── */
  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  /* ── Delete ────────────────────────────────────────────── */
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  /* ── Start edit ────────────────────────────────────────── */
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  /* ── Save edit ─────────────────────────────────────────── */
  const saveEdit = () => {
    if (!editText.trim()) return;
    setTodos(prev =>
      prev.map(t => t.id === editId ? { ...t, text: editText.trim() } : t)
    );
    setEditId(null);
    setEditText('');
  };

  /* ── Filtered todos ────────────────────────────────────── */
  const filtered = todos.filter(t => {
    if (filter === 'active')    return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const percent = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  const priorityColors = { high: 'danger', medium: 'warning', low: 'success' };

  return (
    <div>
      <div className="page-header">
        <h1>To-Do List</h1>
        <p>Manage your tasks and stay on top of your work.</p>
      </div>

      {/* Progress summary */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="flex-between" style={{ marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
            {completedCount} of {todos.length} tasks completed
          </span>
          <span className="badge badge-info">{percent}%</span>
        </div>
        <ProgressBar percent={percent} />
      </div>

      {/* Add task input */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--text-secondary)' }}>ADD NEW TASK</h3>
        <div className="input-group">
          <input
            className="input"
            style={{ flex: 1 }}
            placeholder="What do you need to do?"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
          />
          <select
            className="select"
            style={{ width: 'auto' }}
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          <button className="btn btn-primary" onClick={addTodo}>
            <MdAdd /> Add
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs" style={{ marginBottom: 16 }}>
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className="tab-count">
              {f === 'all' ? todos.length :
               f === 'active' ? todos.filter(t => !t.completed).length :
               completedCount}
            </span>
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="todo-list">
        {filtered.length === 0 && (
          <div className="empty-state card">
            <p>No tasks here! {filter === 'all' ? 'Add your first task above.' : ''}</p>
          </div>
        )}
        {filtered.map(todo => (
          <div key={todo.id} className={`todo-item card ${todo.completed ? 'todo-item--done' : ''}`}>
            {/* Checkbox */}
            <button
              className={`todo-check ${todo.completed ? 'checked' : ''}`}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.completed && <MdCheck size={13} />}
            </button>

            {/* Text / Edit mode */}
            <div className="todo-body">
              {editId === todo.id ? (
                <input
                  className="input"
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditId(null); }}
                  autoFocus
                />
              ) : (
                <span className={`todo-text ${todo.completed ? 'done' : ''}`}>
                  {todo.text}
                </span>
              )}
              <span className={`badge badge-${priorityColors[todo.priority]}`} style={{ fontSize: 10 }}>
                {todo.priority}
              </span>
            </div>

            {/* Actions */}
            <div className="todo-actions">
              {editId === todo.id ? (
                <>
                  <button className="btn btn-success btn-icon" onClick={saveEdit} title="Save"><MdCheck /></button>
                  <button className="btn btn-ghost btn-icon" onClick={() => setEditId(null)} title="Cancel"><MdClose /></button>
                </>
              ) : (
                <>
                  <button className="btn btn-ghost btn-icon" onClick={() => startEdit(todo)} title="Edit"><MdEdit /></button>
                  <button className="btn btn-danger btn-icon" onClick={() => deleteTodo(todo.id)} title="Delete"><MdDelete /></button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;

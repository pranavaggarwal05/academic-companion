// pages/BudgetPlanner.js — Track income and expenses, show balance

import React, { useState, useEffect } from 'react';
import { MdAdd, MdDelete, MdTrendingUp, MdTrendingDown, MdAccountBalance } from 'react-icons/md';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import './BudgetPlanner.css';

const DEFAULT_BUDGET = { income: [], expenses: [] };

function BudgetPlanner() {
  const [budget, setBudget] = useState(() => getStorage(KEYS.BUDGET, DEFAULT_BUDGET));

  // Form state
  const [type, setType]         = useState('income');
  const [description, setDesc]  = useState('');
  const [amount, setAmount]     = useState('');
  const [category, setCategory] = useState('other');

  useEffect(() => { setStorage(KEYS.BUDGET, budget); }, [budget]);

  const INCOME_CATS   = ['Stipend','Part-time','Family','Scholarship','Freelance','Other'];
  const EXPENSE_CATS  = ['Food','Transport','Books','Rent','Entertainment','Shopping','Medical','Other'];

  /* ── Add entry ─────────────────────────────────────────── */
  const addEntry = () => {
    if (!description.trim() || !amount || Number(amount) <= 0) return;
    const entry = {
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString(),
    };
    setBudget(prev => ({
      ...prev,
      [type]: [entry, ...prev[type]],
    }));
    setDesc(''); setAmount(''); setCategory('other');
  };

  /* ── Delete entry ──────────────────────────────────────── */
  const deleteEntry = (entryType, id) => {
    setBudget(prev => ({
      ...prev,
      [entryType]: prev[entryType].filter(e => e.id !== id),
    }));
  };

  /* ── Totals ────────────────────────────────────────────── */
  const totalIncome   = budget.income.reduce((s, e) => s + e.amount, 0);
  const totalExpenses = budget.expenses.reduce((s, e) => s + e.amount, 0);
  const balance       = totalIncome - totalExpenses;
  const savingRate    = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  return (
    <div>
      <div className="page-header">
        <h1>Budget Planner</h1>
        <p>Track your income and expenses as a student.</p>
      </div>

      {/* ── Summary Cards ──────────────────────────────────── */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card budget-stat income-stat">
          <MdTrendingUp size={22} />
          <div>
            <p className="budget-stat-label">Total Income</p>
            <p className="budget-stat-value">₹{totalIncome.toLocaleString()}</p>
          </div>
        </div>
        <div className="card budget-stat expense-stat">
          <MdTrendingDown size={22} />
          <div>
            <p className="budget-stat-label">Total Expenses</p>
            <p className="budget-stat-value">₹{totalExpenses.toLocaleString()}</p>
          </div>
        </div>
        <div className={`card budget-stat ${balance >= 0 ? 'balance-pos' : 'balance-neg'}`}>
          <MdAccountBalance size={22} />
          <div>
            <p className="budget-stat-label">Balance</p>
            <p className="budget-stat-value">₹{balance.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* ── Add Entry Form ────────────────────────────────── */}
        <div className="card">
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
            ADD TRANSACTION
          </h3>
          {/* Type toggle */}
          <div className="type-toggle" style={{ marginBottom: 14 }}>
            <button
              className={`toggle-btn ${type === 'income' ? 'income-active' : ''}`}
              onClick={() => { setType('income'); setCategory('other'); }}
            >
              <MdTrendingUp /> Income
            </button>
            <button
              className={`toggle-btn ${type === 'expenses' ? 'expense-active' : ''}`}
              onClick={() => { setType('expenses'); setCategory('other'); }}
            >
              <MdTrendingDown /> Expense
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="form-group">
              <label>Description</label>
              <input className="input" placeholder="e.g. Monthly stipend" value={description} onChange={e => setDesc(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Amount (₹)</label>
              <input className="input" type="number" min="0" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select className="select" value={category} onChange={e => setCategory(e.target.value)}>
                {(type === 'income' ? INCOME_CATS : EXPENSE_CATS).map(c => (
                  <option key={c} value={c.toLowerCase()}>{c}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" onClick={addEntry} style={{ marginTop: 4 }}>
              <MdAdd /> Add Transaction
            </button>
          </div>
        </div>

        {/* ── Transaction History ───────────────────────────── */}
        <div className="card">
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>
            TRANSACTIONS
          </h3>
          <div className="transactions-list">
            {[...budget.income.map(e => ({ ...e, _type: 'income' })),
              ...budget.expenses.map(e => ({ ...e, _type: 'expenses' }))]
              .sort((a, b) => b.id - a.id)
              .map(entry => (
                <div key={`${entry._type}-${entry.id}`} className="transaction-item">
                  <div className={`tx-icon ${entry._type}`}>
                    {entry._type === 'income' ? <MdTrendingUp /> : <MdTrendingDown />}
                  </div>
                  <div className="tx-body">
                    <p className="tx-desc">{entry.description}</p>
                    <p className="tx-meta">{entry.category} • {entry.date}</p>
                  </div>
                  <div className="tx-right">
                    <span className={`tx-amount ${entry._type}`}>
                      {entry._type === 'income' ? '+' : '-'}₹{entry.amount.toLocaleString()}
                    </span>
                    <button className="btn btn-danger btn-icon" onClick={() => deleteEntry(entry._type, entry.id)}>
                      <MdDelete size={14} />
                    </button>
                  </div>
                </div>
              ))}
            {budget.income.length === 0 && budget.expenses.length === 0 && (
              <div className="empty-state"><p>No transactions yet.</p></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetPlanner;

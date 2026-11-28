// HomeLedger: routing, state and every control on the site.
//
// How it works: the page is a single-page app with hash routes (#/, #/transactions,
// #/budgets, #/goals, #/reports). All figures are computed from the transaction list in
// data.js, so the views can never disagree. The household's own changes — added, edited
// or deleted transactions, changed budgets, goal funds — are kept in localStorage, in this
// browser only; nothing is ever sent anywhere. The site makes no network request at all.
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { BUDGETS, CATEGORIES, DEFAULT_MONTH, GOALS, MONTHS, TRANSACTIONS } from './data.js';
import {
  renderBudgets,
  renderDashboard,
  renderGoals,
  renderMissing,
  renderReports,
  renderTransactions,
  transactionListHtml,
} from './views.js';

const STORAGE_KEY = 'homeledger.v1';
const app = document.getElementById('app');
const monthSelect = document.getElementById('monthSelect');

// ---------- state ----------

function seedState() {
  return {
    month: DEFAULT_MONTH,
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...BUDGETS },
    goals: GOALS.map((g) => ({ ...g })),
    txFilter: { category: 'all', query: '' },
    editTxId: null,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const saved = JSON.parse(raw);
    const state = seedState();
    if (Array.isArray(saved.transactions)) state.transactions = saved.transactions;
    if (saved.budgets && typeof saved.budgets === 'object') state.budgets = { ...state.budgets, ...saved.budgets };
    if (Array.isArray(saved.goals)) state.goals = saved.goals;
    if (saved.month && MONTHS.some((m) => m.id === saved.month)) state.month = saved.month;
    return state;
  } catch {
    return seedState();
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        month: state.month,
        transactions: state.transactions,
        budgets: state.budgets,
        goals: state.goals,
      }),
    );
  } catch {
    // Storage can be unavailable (private mode, quota). The site keeps working
    // in memory for the session; nothing else changes.
  }
}

let state = loadState();

function nextTxId() {
  const n = state.transactions.length + 1;
  return `x${Date.now().toString(36)}${n}`;
}

// ---------- routing and rendering ----------

function currentRoute() {
  const part = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ['transactions', 'budgets', 'goals', 'reports'].includes(part) ? part : 'dashboard';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const ctx = {
    month: state.month,
    transactions: state.transactions,
    budgets: state.budgets,
    goals: state.goals,
    txFilter: state.txFilter,
    editTxId: state.editTxId,
  };
  const pages = {
    dashboard: renderDashboard,
    transactions: renderTransactions,
    budgets: renderBudgets,
    goals: renderGoals,
    reports: renderReports,
  };
  const titles = {
    dashboard: 'HomeLedger — Household Budget',
    transactions: 'Transactions | HomeLedger',
    budgets: 'Budgets | HomeLedger',
    goals: 'Savings Goals | HomeLedger',
    reports: 'Reports | HomeLedger',
  };
  app.innerHTML = (pages[route] || renderMissing)(ctx);
  document.title = titles[route] || 'HomeLedger — Household Budget';
  document.querySelectorAll('.main-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  monthSelect.value = state.month;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function refreshTxList() {
  const list = document.getElementById('txList');
  if (list) {
    list.innerHTML = transactionListHtml({
      month: state.month,
      transactions: state.transactions,
      txFilter: state.txFilter,
    });
  }
}

// ---------- month selector ----------

MONTHS.forEach((m) => {
  const option = document.createElement('option');
  option.value = m.id;
  option.textContent = m.label;
  monthSelect.appendChild(option);
});
monthSelect.value = state.month;
monthSelect.addEventListener('change', () => {
  state.month = monthSelect.value;
  state.editTxId = null;
  saveState();
  render();
});

// ---------- transaction form ----------

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'txForm') {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')) * 100) / 100;
    const kind = data.get('kind');
    const category = data.get('category');
    if (!amount || amount <= 0) return;
    const tx = {
      id: state.editTxId || nextTxId(),
      month: state.month,
      date: String(data.get('date')),
      desc: String(data.get('desc')).trim(),
      category,
      amount: kind === 'income' || category === 'income' ? amount : -amount,
    };
    if (state.editTxId) {
      const i = state.transactions.findIndex((t) => t.id === state.editTxId);
      if (i !== -1) state.transactions[i] = tx;
      state.editTxId = null;
    } else {
      state.transactions.push(tx);
    }
    saveState();
    render();
  }
  if (form.id === 'goalForm') {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const target = Number(data.get('target'));
    const saved = Number(data.get('saved')) || 0;
    if (!name || !target || target <= 0) return;
    state.goals.push({ id: `g${Date.now().toString(36)}`, name, target, saved: Math.min(saved, target), note: '' });
    saveState();
    render();
  }
  if (form.hasAttribute('data-goal-form')) {
    event.preventDefault();
    const goal = state.goals.find((g) => g.id === form.getAttribute('data-goal-form'));
    const input = form.querySelector('input');
    const amount = Math.round(Number(input.value) * 100) / 100;
    if (goal && amount > 0) {
      goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
      saveState();
      render();
    }
  }
});

// ---------- clicks: edit, delete, reset ----------

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.getAttribute('data-action');
  const id = button.getAttribute('data-id');
  if (action === 'delete-tx') {
    const tx = state.transactions.find((t) => t.id === id);
    if (tx && window.confirm(`Delete "${tx.desc}" (${tx.date})?`)) {
      state.transactions = state.transactions.filter((t) => t.id !== id);
      if (state.editTxId === id) state.editTxId = null;
      saveState();
      render();
    }
  }
  if (action === 'edit-tx') {
    state.editTxId = id;
    render();
    const form = document.getElementById('txForm');
    if (form) form.scrollIntoView({ block: 'start' });
  }
  if (action === 'cancel-edit') {
    state.editTxId = null;
    render();
  }
  if (action === 'delete-goal') {
    const goal = state.goals.find((g) => g.id === id);
    if (goal && window.confirm(`Delete the goal "${goal.name}"?`)) {
      state.goals = state.goals.filter((g) => g.id !== id);
      saveState();
      render();
    }
  }
  if (action === 'reset-data') {
    if (window.confirm('Reset everything to the sample household data? Your changes will be lost.')) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Nothing to clear; fall through to the in-memory reset.
      }
      state = seedState();
      render();
    }
  }
});

// ---------- filters and budget editing ----------

document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.id === 'txCategoryFilter') {
    state.txFilter.category = el.value;
    refreshTxList();
  }
  if (el.hasAttribute && el.hasAttribute('data-budget-for')) {
    const cat = el.getAttribute('data-budget-for');
    const value = Number(el.value);
    if (Number.isFinite(value) && value >= 0) {
      state.budgets[cat] = Math.round(value * 100) / 100;
      saveState();
      render();
    }
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'txSearch') {
    state.txFilter.query = event.target.value;
    refreshTxList();
  }
});

window.addEventListener('hashchange', () => {
  state.editTxId = null;
  render();
});

render();

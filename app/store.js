// store.js — state, persistence and the money maths.
// One job only: hold the household's data, save every change to
// localStorage (client-side only, nothing leaves the browser), and
// answer the totals every view needs.

import { CATEGORIES, HOUSEHOLD, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'hartley-budget-v1';

function freshState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    limits: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.limit])),
  };
}

function loadStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = loadStoredState() || freshState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the site keeps working in memory.
  }
}

export function resetState() {
  const fresh = freshState();
  state.transactions = fresh.transactions;
  state.goals = fresh.goals;
  state.bills = fresh.bills;
  state.limits = fresh.limits;
  saveState();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#777777', limit: 0 };
}

export function categoryLabel(id) {
  return id === 'income' ? 'Income' : categoryById(id).label;
}

export function money(amount) {
  const n = Number(amount) || 0;
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(amount) {
  const n = Number(amount) || 0;
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function monthExpenses() {
  return state.transactions.filter((t) => t.type === 'expense');
}

export function monthIncome() {
  return state.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpent() {
  return monthExpenses().reduce((sum, t) => sum + t.amount, 0);
}

export function monthRemaining() {
  return monthIncome() - monthSpent();
}

export function spentByCategory() {
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of monthExpenses()) {
    if (totals[t.category] !== undefined) totals[t.category] += t.amount;
  }
  return totals;
}

export function budgetRows() {
  const spent = spentByCategory();
  return CATEGORIES.map((c) => {
    const limit = state.limits[c.id] ?? c.limit;
    const used = spent[c.id] || 0;
    return { ...c, limit, spent: used, left: limit - used, pct: limit > 0 ? (used / limit) * 100 : 0 };
  });
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, c) => sum + (state.limits[c.id] ?? c.limit), 0);
}

export function sortedTransactions() {
  return [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function runningBalances() {
  // Oldest first, so each row shows the balance right after that row.
  const ordered = [...state.transactions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  let balance = HOUSEHOLD.startingBalance;
  const byId = {};
  for (const t of ordered) {
    balance += t.type === 'income' ? t.amount : -t.amount;
    byId[t.id] = balance;
  }
  return byId;
}

export function currentBalance() {
  return HOUSEHOLD.startingBalance + monthIncome() - monthSpent();
}

export function upcomingBills() {
  return [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));
}

export function unpaidBillsTotal() {
  return state.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function goalsTotal() {
  return state.goals.reduce((sum, g) => sum + g.saved, 0);
}

export function nextTransactionId() {
  let n = state.transactions.length + 1;
  while (state.transactions.some((t) => t.id === 't' + String(n).padStart(2, '0'))) n++;
  return 't' + String(n).padStart(2, '0');
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[m - 1] + ' ' + d + ', ' + y;
}

export function shortDate(iso) {
  const [, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[m - 1] + ' ' + d;
}

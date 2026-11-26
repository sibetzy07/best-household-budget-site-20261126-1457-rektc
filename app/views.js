// views.js — the five hash-routed views and their controls.
// One job: turn the state in store.js into HTML and wire every button,
// form and input on the page. Every view is reachable from the top nav
// and the bottom phone nav; every control does what its label says.

import { CATEGORIES, HOUSEHOLD, MONTHLY_TREND } from './data.js';
import { drawDonut, drawTrendBars } from './charts.js';
import {
  budgetRows, categoryLabel, currentBalance, formatDate, goalsTotal, money,
  moneyShort, monthIncome, monthRemaining, monthSpent, nextTransactionId,
  resetState, runningBalances, saveState, shortDate, sortedTransactions,
  spentByCategory, state, totalBudget, upcomingBills, unpaidBillsTotal,
} from './store.js';

let editingId = null;

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function progressBar(pct, tone) {
  const capped = Math.min(100, Math.max(0, pct));
  return '<div class="bar" role="progressbar" aria-valuenow="' + Math.round(pct) +
    '" aria-valuemin="0" aria-valuemax="100"><span class="bar-fill ' + tone +
    '" style="width:' + capped + '%"></span></div>';
}

function toneFor(pct) {
  if (pct > 100) return 'bar-over';
  if (pct > 85) return 'bar-warn';
  return 'bar-ok';
}

function transactionRow(t, balance) {
  const sign = t.type === 'income' ? '+' : '−';
  const cls = t.type === 'income' ? 'amount-in' : 'amount-out';
  return '<tr><td>' + shortDate(t.date) + '</td>' +
    '<td>' + escapeHtml(t.description) + '</td>' +
    '<td><span class="chip">' + escapeHtml(categoryLabel(t.category)) + '</span></td>' +
    '<td class="' + cls + '">' + sign + money(t.amount) + '</td>' +
    '<td class="balance-col">' + money(balance) + '</td>' +
    '<td class="row-actions"><button type="button" data-edit="' + t.id + '">Edit</button> ' +
    '<button type="button" data-delete="' + t.id + '">Delete</button></td></tr>';
}

export function viewDashboard() {
  const spent = monthSpent();
  const income = monthIncome();
  const remaining = monthRemaining();
  const rows = budgetRows().slice().sort((a, b) => b.pct - a.pct);
  const recent = sortedTransactions().slice(0, 6);
  const bills = upcomingBills();
  const unpaid = bills.filter((b) => !b.paid);
  const byCat = spentByCategory();
  const donutSlices = CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const topCats = donutSlices.slice(0, 5);
  const savedThisMonth = remaining > 0 ? remaining : 0;

  return '' +
    '<section class="hero"><div><p class="eyebrow">' + HOUSEHOLD.month + ' · ' + HOUSEHOLD.name + '</p>' +
    '<h1>November, on track.</h1>' +
    '<p class="lede">Income, spending and what is left — for a family of four, ' +
    'all in one place. ' + moneyShort(savedThisMonth) + ' is still unspent this month.</p></div>' +
    '<div class="hero-card"><p class="muted">Current balance</p><p class="big-number">' + money(currentBalance()) + '</p>' +
    '<p class="muted">Started November at ' + money(HOUSEHOLD.startingBalance) + '</p>' +
    '<a class="button" href="#/transactions">See all transactions</a></div></section>' +

    '<section class="stat-grid" aria-label="Month overview">' +
    '<div class="stat stat-in"><p>Income</p><strong>' + money(income) + '</strong><span>2 salaries + freelance work</span></div>' +
    '<div class="stat stat-out"><p>Spending</p><strong>' + money(spent) + '</strong><span>Across ' + CATEGORIES.length + ' categories</span></div>' +
    '<div class="stat stat-left"><p>Still to spend</p><strong>' + money(remaining) + '</strong><span>Of ' + money(income) + ' coming in</span></div>' +
    '<div class="stat stat-bills"><p>Bills still due</p><strong>' + money(unpaidBillsTotal()) + '</strong><span>' + unpaid.length + ' bill' + (unpaid.length === 1 ? '' : 's') + ' left this month</span></div>' +
    '</section>' +

    '<section class="grid-2">' +
    '<article class="card"><h2>Where the money went</h2>' +
    '<canvas id="donut" width="320" height="220" aria-label="Donut chart of spending by category"></canvas>' +
    '<ul class="legend">' + topCats.map((s) => '<li><span class="dot" style="background:' + s.color + '"></span>' + escapeHtml(s.label) + ' <strong>' + money(s.value) + '</strong></li>').join('') + '</ul>' +
    '<p class="muted">Housing is the biggest slice, as usual — rent comes out on the 1st.</p></article>' +

    '<article class="card"><h2>Six months: income vs spending</h2>' +
    '<canvas id="trend" width="320" height="200" aria-label="Bar chart of income and spending, June to November"></canvas>' +
    '<p class="muted">November spending (' + moneyShort(MONTHLY_TREND[5].spent) + ') runs higher than October — ' +
    'rent, the Thanksgiving shop and Leo’s glasses all landed in the same month.</p>' +
    '<p><a href="#/budgets">Check the budgets →</a></p></article>' +
    '</section>' +

    '<section class="grid-2">' +
    '<article class="card"><h2>Budgets at a glance</h2>' +
    rows.slice(0, 5).map((r) => '<div class="budget-line"><div class="budget-head"><span>' + escapeHtml(r.label) + '</span><span>' + money(r.spent) + ' of ' + money(r.limit) + '</span></div>' + progressBar(r.pct, toneFor(r.pct)) + '</div>').join('') +
    '<p><a href="#/budgets">All ' + CATEGORIES.length + ' budgets →</a></p></article>' +

    '<article class="card"><h2>Recent transactions</h2>' +
    '<ul class="tx-list">' + recent.map((t) => '<li><div><strong>' + escapeHtml(t.description) + '</strong><span class="muted">' + formatDate(t.date) + ' · ' + escapeHtml(categoryLabel(t.category)) + '</span></div><span class="' + (t.type === 'income' ? 'amount-in' : 'amount-out') + '">' + (t.type === 'income' ? '+' : '−') + money(t.amount) + '</span></li>').join('') + '</ul>' +
    '<p><a href="#/transactions">Full list with search →</a></p></article>' +
    '</section>' +

    '<section class="grid-2">' +
    '<article class="card"><h2>Savings goals</h2>' +
    state.goals.map((g) => {
      const pct = (g.saved / g.target) * 100;
      return '<div class="goal-line"><div class="budget-head"><span>' + escapeHtml(g.name) + '</span><span>' + money(g.saved) + ' of ' + money(g.target) + '</span></div>' + progressBar(pct, 'bar-ok') + '<p class="muted">' + Math.round(pct) + '% there — ' + money(g.target - g.saved) + ' to go.</p></div>';
    }).join('') +
    '<p><a href="#/goals">Add money to a goal →</a></p></article>' +

    '<article class="card"><h2>Upcoming bills</h2>' +
    '<ul class="tx-list">' + bills.map((b) => '<li><div><strong>' + escapeHtml(b.name) + '</strong><span class="muted">Due ' + formatDate(b.due) + '</span></div><span class="' + (b.paid ? 'paid-tag' : 'due-tag') + '">' + (b.paid ? 'Paid ✓' : money(b.amount) + ' due') + '</span></li>').join('') + '</ul>' +
    '<p><a href="#/bills">Manage bills →</a></p></article>' +
    '</section>' +

    '<section class="card tip-card"><h2>Tip for this month</h2>' +
    '<p>Dining out is at ' + Math.round(rows.find((r) => r.id === 'dining').pct) + '% of its budget with a week to go. ' +
    'One more home-cooked dinner instead of takeaway keeps it under ' + money(rows.find((r) => r.id === 'dining').limit) + '.</p>' +
    '<p><button type="button" id="reset-data">Reset to the November sample data</button></p></section>';
}

export function viewTransactions() {
  const balances = runningBalances();
  const rows = sortedTransactions();
  return '' +
    '<section class="page-head"><div><p class="eyebrow">' + HOUSEHOLD.month + '</p><h1>Transactions</h1>' +
    '<p class="lede">Every dollar in and out, newest first. The balance column shows the running balance after each row.</p></div>' +
    '<div class="hero-card"><p class="muted">Current balance</p><p class="big-number">' + money(currentBalance()) + '</p></div></section>' +

    '<section class="card"><h2>Add a transaction</h2>' +
    '<form id="tx-form" class="form-grid">' +
    '<label>Date<input type="date" id="tx-date" value="2026-11-26" required></label>' +
    '<label>Description<input type="text" id="tx-desc" maxlength="80" placeholder="e.g. GreenMart weekly shop" required></label>' +
    '<label>Category<select id="tx-category">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + escapeHtml(c.label) + '</option>').join('') + '<option value="income">Income</option></select></label>' +
    '<label>Amount ($) <input type="number" id="tx-amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
    '<label>Type<select id="tx-type"><option value="expense">Expense</option><option value="income">Income</option></select></label>' +
    '<div class="form-actions"><button type="submit" id="tx-submit">Add transaction</button> <button type="button" id="tx-cancel" hidden>Cancel edit</button></div>' +
    '<p class="form-note" id="tx-note">New transactions are saved on this device and survive a reload.</p>' +
    '</form></section>' +

    '<section class="card"><h2>Filter the list</h2>' +
    '<div class="filter-row">' +
    '<label>Category <select id="filter-category"><option value="">All categories</option>' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + escapeHtml(c.label) + '</option>').join('') + '<option value="income">Income</option></select></label>' +
    '<label>Search <input type="search" id="filter-search" placeholder="Search descriptions…"></label>' +
    '<p class="muted" id="filter-count">' + rows.length + ' transactions</p>' +
    '</div>' +
    '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>Balance</th><th>Actions</th></tr></thead>' +
    '<tbody id="tx-body">' + rows.map((t) => transactionRow(t, balances[t.id])).join('') + '</tbody></table></div></section>';
}

export function viewBudgets() {
  const rows = budgetRows();
  const over = rows.filter((r) => r.pct > 100);
  return '' +
    '<section class="page-head"><div><p class="eyebrow">' + HOUSEHOLD.month + '</p><h1>Budgets</h1>' +
    '<p class="lede">A monthly limit for each category. Edit a limit and save — the dashboard and the warnings update at once.</p></div>' +
    '<div class="hero-card"><p class="muted">Total budgeted</p><p class="big-number">' + money(totalBudget()) + '</p><p class="muted">Spent so far: ' + money(monthSpent()) + '</p></div></section>' +
    (over.length ? '<section class="card warn-card"><h2>⚠ Over budget</h2><p>' + over.map((r) => escapeHtml(r.label) + ' is ' + money(r.spent - r.limit) + ' over its ' + money(r.limit) + ' limit').join('; ') + '.</p></section>'
      : '<section class="card ok-card"><h2>✓ Nothing over budget</h2><p>Every category is inside its limit so far this month. Groceries is the closest at ' + Math.round(rows.find((r) => r.id === 'groceries').pct) + '% — the Thanksgiving shop pushed it up.</p></section>') +
    '<section class="budget-list">' +
    rows.map((r) => '<article class="card budget-card"><div class="budget-head"><h2>' + escapeHtml(r.label) + '</h2><span class="budget-pct">' + Math.round(r.pct) + '%</span></div>' +
      progressBar(r.pct, toneFor(r.pct)) +
      '<p><strong>' + money(r.spent) + '</strong> spent of <strong>' + money(r.limit) + '</strong> · ' + (r.left >= 0 ? money(r.left) + ' left' : money(-r.left) + ' over') + '</p>' +
      (r.pct > 100 ? '<p class="over-note">Over by ' + money(r.spent - r.limit) + ' — move money from another category or trim this week.</p>' : '') +
      '<form class="limit-form" data-limit-form="' + r.id + '"><label>Monthly limit ($) <input type="number" min="0" step="1" value="' + r.limit + '" required></label><button type="submit">Save limit</button></form>' +
      '</article>').join('') +
    '</section>';
}

export function viewGoals() {
  return '' +
    '<section class="page-head"><div><p class="eyebrow">Saving, slowly and surely</p><h1>Savings goals</h1>' +
    '<p class="lede">Three things the family is saving for. Add money whenever there is some to spare — every dollar moves the bar.</p></div>' +
    '<div class="hero-card"><p class="muted">Saved across all goals</p><p class="big-number">' + money(goalsTotal()) + '</p><p class="muted">Still to save: ' + money(state.goals.reduce((s, g) => s + (g.target - g.saved), 0)) + '</p></div></section>' +
    '<section class="goal-list">' +
    state.goals.map((g) => {
      const pct = Math.min(100, (g.saved / g.target) * 100);
      return '<article class="card goal-card"><h2>' + escapeHtml(g.name) + '</h2><p>' + escapeHtml(g.note) + '</p>' +
        progressBar(pct, 'bar-ok') +
        '<p><strong>' + money(g.saved) + '</strong> of ' + money(g.target) + ' · ' + Math.round(pct) + '% · ' + money(g.target - g.saved) + ' to go</p>' +
        '<form class="fund-form" data-fund-form="' + g.id + '"><label>Add funds ($) <input type="number" min="0.01" step="0.01" placeholder="25.00" required></label><button type="submit">Add funds</button></form>' +
        '</article>';
    }).join('') +
    '</section>' +
    '<section class="card"><h2>Add a new goal</h2>' +
    '<form id="goal-form" class="form-grid"><label>Goal name<input type="text" id="goal-name" maxlength="60" placeholder="e.g. New washing machine" required></label>' +
    '<label>Target amount ($) <input type="number" id="goal-target" min="1" step="1" placeholder="500" required></label>' +
    '<div class="form-actions"><button type="submit">Create goal</button></div>' +
    '<p class="form-note">A new goal starts at $0 saved.</p></form></section>';
}

export function viewBills() {
  const bills = upcomingBills();
  const unpaid = bills.filter((b) => !b.paid);
  return '' +
    '<section class="page-head"><div><p class="eyebrow">' + HOUSEHOLD.month + '</p><h1>Bills</h1>' +
    '<p class="lede">The recurring bills, in due-date order. Mark one paid when the money has gone out.</p></div>' +
    '<div class="hero-card"><p class="muted">Still to pay</p><p class="big-number">' + money(unpaidBillsTotal()) + '</p><p class="muted">' + unpaid.length + ' of ' + bills.length + ' bills unpaid</p></div></section>' +
    '<section class="bill-list">' +
    bills.map((b) => '<article class="card bill-card ' + (b.paid ? 'bill-paid' : 'bill-due') + '"><div><h2>' + escapeHtml(b.name) + '</h2>' +
      '<p class="muted">Due ' + formatDate(b.due) + ' · ' + escapeHtml(b.note) + '</p></div>' +
      '<div class="bill-right"><p class="big-number">' + money(b.amount) + '</p>' +
      '<p><span class="' + (b.paid ? 'paid-tag' : 'due-tag') + '">' + (b.paid ? 'Paid ✓' : 'Unpaid') + '</span></p>' +
      '<button type="button" data-bill="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></div></article>').join('') +
    '</section>' +
    '<section class="card"><h2>How the Hartleys pay</h2><p>Rent, power, internet and water are on auto-pay, so they never miss a due date. ' +
    'Car insurance and the phone plan are paid by hand — that is why they are the ones to watch. ' +
    'A bill marked paid here stays paid on this device until you change it.</p></section>';
}

function bindDashboard(root) {
  const donut = root.querySelector('#donut');
  if (donut) {
    const byCat = spentByCategory();
    drawDonut(donut, CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color })).filter((s) => s.value > 0));
  }
  const trend = root.querySelector('#trend');
  if (trend) drawTrendBars(trend);
  const reset = root.querySelector('#reset-data');
  if (reset) reset.addEventListener('click', () => {
    if (window.confirm('Reset everything to the November sample data? Your edits will be lost.')) {
      resetState();
      renderRoute();
    }
  });
}

function refreshTransactionTable() {
  const body = document.querySelector('#tx-body');
  if (!body) return;
  const cat = document.querySelector('#filter-category').value;
  const q = document.querySelector('#filter-search').value.trim().toLowerCase();
  const balances = runningBalances();
  const rows = sortedTransactions().filter((t) => (!cat || t.category === cat) && (!q || t.description.toLowerCase().includes(q)));
  body.innerHTML = rows.map((t) => transactionRow(t, balances[t.id])).join('') ||
    '<tr><td colspan="6">No transactions match that filter.</td></tr>';
  document.querySelector('#filter-count').textContent = rows.length + ' transaction' + (rows.length === 1 ? '' : 's');
}

function bindTransactions(root) {
  const form = root.querySelector('#tx-form');
  const note = root.querySelector('#tx-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = root.querySelector('#tx-desc').value.trim();
    const amount = Number(root.querySelector('#tx-amount').value);
    const date = root.querySelector('#tx-date').value;
    const category = root.querySelector('#tx-category').value;
    const type = root.querySelector('#tx-type').value;
    if (!desc || !amount || amount <= 0 || !date) return;
    if (editingId) {
      const t = state.transactions.find((x) => x.id === editingId);
      if (t) Object.assign(t, { description: desc, amount, date, category, type });
      editingId = null;
      note.textContent = 'Transaction updated.';
    } else {
      state.transactions.push({ id: nextTransactionId(), date, description: desc, category, amount, type });
      note.textContent = 'Transaction added.';
    }
    saveState();
    form.reset();
    root.querySelector('#tx-date').value = '2026-11-26';
    root.querySelector('#tx-submit').textContent = 'Add transaction';
    root.querySelector('#tx-cancel').hidden = true;
    renderRoute();
  });
  root.querySelector('#tx-cancel').addEventListener('click', () => {
    editingId = null;
    form.reset();
    root.querySelector('#tx-date').value = '2026-11-26';
    root.querySelector('#tx-submit').textContent = 'Add transaction';
    root.querySelector('#tx-cancel').hidden = true;
    note.textContent = 'Edit cancelled.';
  });
  root.querySelector('#filter-category').addEventListener('change', refreshTransactionTable);
  root.querySelector('#filter-search').addEventListener('input', refreshTransactionTable);
  root.querySelector('#tx-body').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit]');
    const delBtn = e.target.closest('[data-delete]');
    if (editBtn) {
      const t = state.transactions.find((x) => x.id === editBtn.dataset.edit);
      if (!t) return;
      editingId = t.id;
      root.querySelector('#tx-date').value = t.date;
      root.querySelector('#tx-desc').value = t.description;
      root.querySelector('#tx-category').value = t.category;
      root.querySelector('#tx-amount').value = t.amount;
      root.querySelector('#tx-type').value = t.type;
      root.querySelector('#tx-submit').textContent = 'Save changes';
      root.querySelector('#tx-cancel').hidden = false;
      note.textContent = 'Editing “' + t.description + '” — change anything, then Save changes.';
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (delBtn) {
      const t = state.transactions.find((x) => x.id === delBtn.dataset.delete);
      if (!t) return;
      if (window.confirm('Delete “' + t.description + '” (' + money(t.amount) + ')?')) {
        state.transactions = state.transactions.filter((x) => x.id !== t.id);
        saveState();
        renderRoute();
      }
    }
  });
}

function bindBudgets(root) {
  root.querySelectorAll('[data-limit-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = form.dataset.limitForm;
      const value = Number(form.querySelector('input').value);
      if (Number.isFinite(value) && value >= 0) {
        state.limits[id] = value;
        saveState();
        renderRoute();
      }
    });
  });
}

function bindGoals(root) {
  root.querySelectorAll('[data-fund-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = state.goals.find((g) => g.id === form.dataset.fundForm);
      const amount = Number(form.querySelector('input').value);
      if (goal && amount > 0) {
        goal.saved = Math.round((goal.saved + amount) * 100) / 100;
        saveState();
        renderRoute();
      }
    });
  });
  const goalForm = root.querySelector('#goal-form');
  goalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = root.querySelector('#goal-name').value.trim();
    const target = Number(root.querySelector('#goal-target').value);
    if (!name || !target || target <= 0) return;
    state.goals.push({ id: 'g' + Date.now(), name, note: 'Added by the family.', target, saved: 0 });
    saveState();
    renderRoute();
  });
}

function bindBills(root) {
  root.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === btn.dataset.bill);
      if (!bill) return;
      bill.paid = !bill.paid;
      saveState();
      renderRoute();
    });
  });
}

const ROUTES = {
  '/dashboard': { render: viewDashboard, bind: bindDashboard },
  '/transactions': { render: viewTransactions, bind: bindTransactions },
  '/budgets': { render: viewBudgets, bind: bindBudgets },
  '/goals': { render: viewGoals, bind: bindGoals },
  '/bills': { render: viewBills, bind: bindBills },
};

export function currentRoute() {
  const hash = window.location.hash || '#/dashboard';
  const path = hash.slice(1);
  return ROUTES[path] ? path : '/dashboard';
}

export function renderRoute() {
  const route = currentRoute();
  const root = document.querySelector('#view');
  root.innerHTML = ROUTES[route].render();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  ROUTES[route].bind(root);
  window.scrollTo(0, 0);
}

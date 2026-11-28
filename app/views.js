// HomeLedger views: every page of the site, as HTML strings. All figures come from the
// transaction list, so the dashboard, budgets and reports can never disagree with each other.

import { CATEGORIES, MONTHS } from './data.js';

// ---------- formatting and shared maths ----------

export function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  return '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: '#888888' };
}

export function monthLabel(monthId) {
  const found = MONTHS.find((m) => m.id === monthId);
  return found ? found.label : monthId;
}

// Totals for one month, computed from the transactions alone.
export function monthSummary(transactions, monthId) {
  const list = transactions.filter((t) => t.month === monthId);
  const income = list.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const spent = list.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const balance = income - spent;
  const savingsRate = income > 0 ? (balance / income) * 100 : 0;
  return { list, income, spent, balance, savingsRate };
}

// Spending per category for one month, in the site's category order, plus the budget
// position of each. `budgets` is the household's monthly budget by category id.
export function categoryTotals(transactions, budgets, monthId) {
  const list = transactions.filter((t) => t.month === monthId);
  return CATEGORIES.map((cat) => {
    const spent = list
      .filter((t) => t.category === cat.id)
      .reduce((s, t) => s - t.amount, 0);
    const budget = budgets[cat.id] || 0;
    const remaining = budget - spent;
    const pct = budget > 0 ? (spent / budget) * 100 : 0;
    return { ...cat, spent, budget, remaining, pct };
  });
}

export function budgetStatus(t) {
  if (t.pct > 100) return { label: 'Over budget', cls: 'over' };
  if (t.pct >= 100) return { label: 'At limit', cls: 'limit' };
  if (t.pct >= 90) return { label: 'Nearly there', cls: 'near' };
  return { label: 'On track', cls: 'ok' };
}

function progressBar(pct, cls) {
  const width = Math.min(100, Math.max(0, pct));
  return `<div class="bar" role="img" aria-label="${pct.toFixed(0)} percent used"><span class="bar-fill ${cls}" style="width:${width.toFixed(1)}%"></span></div>`;
}

function statCards(summary) {
  return `<section class="stats" aria-label="Month summary">
    <article class="stat"><span class="stat-label">Income</span><strong class="stat-value income">${money(summary.income)}</strong><span class="stat-note">2 paychecks</span></article>
    <article class="stat"><span class="stat-label">Expenses</span><strong class="stat-value expense">${money(summary.spent)}</strong><span class="stat-note">${summary.list.filter((t) => t.amount < 0).length} purchases</span></article>
    <article class="stat"><span class="stat-label">Balance</span><strong class="stat-value">${money(summary.balance)}</strong><span class="stat-note">left over this month</span></article>
    <article class="stat"><span class="stat-label">Savings rate</span><strong class="stat-value">${summary.savingsRate.toFixed(1)}%</strong><span class="stat-note">of income kept</span></article>
  </section>`;
}

// ---------- dashboard ----------

export function renderDashboard(ctx) {
  const summary = monthSummary(ctx.transactions, ctx.month);
  const totals = categoryTotals(ctx.transactions, ctx.budgets, ctx.month);
  const top = [...totals].sort((a, b) => b.spent - a.spent).slice(0, 6);
  const over = totals.filter((t) => t.pct > 100).length;
  const atLimit = totals.filter((t) => Math.abs(t.pct - 100) < 0.0001).length;
  const near = totals.filter((t) => t.pct >= 90 && t.pct < 100).length;
  const onTrack = totals.length - over - atLimit - near;
  const recent = [...summary.list].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 8);
  const goalsTotal = ctx.goals.reduce((s, g) => s + g.saved, 0);
  const goalsTarget = ctx.goals.reduce((s, g) => s + g.target, 0);

  const healthLine =
    over > 0
      ? `${over} budget${over > 1 ? 's' : ''} over, ${atLimit} at the limit, ${near} nearly there, ${onTrack} on track.`
      : `${atLimit} budget${atLimit === 1 ? '' : 's'} fully used, ${near} nearly there, ${onTrack} on track, none over budget.`;

  return `<h1>${esc(monthLabel(ctx.month))} at a glance</h1>
  <p class="lede">Income, spending and savings for the household, all from the same transactions — nothing here is typed in by hand.</p>
  ${statCards(summary)}
  <div class="grid-two">
    <section class="card">
      <h2>Where the money went</h2>
      <p class="muted">Biggest categories this month, against their budgets.</p>
      <ul class="cat-list">
        ${top
          .map(
            (t) => `<li>
              <span class="dot" style="background:${t.color}"></span>
              <span class="cat-name">${esc(t.name)}</span>
              <span class="cat-amount">${money(t.spent)}</span>
              ${progressBar(t.pct, budgetStatus(t).cls)}
              <span class="cat-pct">${t.pct.toFixed(0)}% of ${moneyShort(t.budget)}</span>
            </li>`,
          )
          .join('')}
      </ul>
      <p><a class="link" href="#/budgets">See all ${totals.length} budgets →</a></p>
    </section>
    <section class="card">
      <h2>Budget health</h2>
      <p class="big-line">${esc(healthLine)}</p>
      <p class="muted">Total budget ${money(totals.reduce((s, t) => s + t.budget, 0))} · spent ${money(summary.spent)} · <strong>${money(totals.reduce((s, t) => s + t.remaining, 0))} left</strong></p>
      <h2 class="subhead">Savings goals</h2>
      <p class="muted">${money(goalsTotal)} saved of ${money(goalsTarget)} across ${ctx.goals.length} goals.</p>
      <ul class="goal-mini">
        ${ctx.goals
          .slice(0, 3)
          .map(
            (g) => `<li><span>${esc(g.name)}</span>${progressBar((g.saved / g.target) * 100, 'goal')}<span>${money(g.saved)} / ${moneyShort(g.target)}</span></li>`,
          )
          .join('')}
      </ul>
      <p><a class="link" href="#/goals">See all goals →</a></p>
    </section>
  </div>
  <section class="card">
    <h2>Recent transactions</h2>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>
        ${recent
          .map(
            (t) => `<tr>
              <td>${esc(t.date.slice(5))}</td>
              <td>${esc(t.desc)}</td>
              <td><span class="dot" style="background:${categoryById(t.category).color}"></span> ${esc(categoryById(t.category).name)}</td>
              <td class="num ${t.amount < 0 ? 'expense' : 'income'}">${money(t.amount)}</td>
            </tr>`,
          )
          .join('')}
      </tbody>
    </table>
    <p><a class="link" href="#/transactions">See all ${summary.list.length} transactions →</a></p>
  </section>`;
}

// ---------- transactions ----------

function transactionRows(list) {
  if (list.length === 0) {
    return `<tr><td colspan="5" class="empty">No transactions match this filter. Try another category or clear the search.</td></tr>`;
  }
  return list
    .map(
      (t) => `<tr>
        <td>${esc(t.date)}</td>
        <td>${esc(t.desc)}</td>
        <td><span class="dot" style="background:${categoryById(t.category).color}"></span> ${esc(categoryById(t.category).name)}</td>
        <td class="num ${t.amount < 0 ? 'expense' : 'income'}">${money(t.amount)}</td>
        <td class="actions">
          <button type="button" class="btn small" data-action="edit-tx" data-id="${esc(t.id)}">Edit</button>
          <button type="button" class="btn small danger" data-action="delete-tx" data-id="${esc(t.id)}">Delete</button>
        </td>
      </tr>`,
    )
    .join('');
}

export function transactionListHtml(ctx) {
  const summary = monthSummary(ctx.transactions, ctx.month);
  const filtered = filterTransactions(summary.list, ctx.txFilter);
  return `<p class="muted">${filtered.length} of ${summary.list.length} transactions · ${money(summary.spent)} spent · ${money(summary.income)} in</p>
  <div class="table-wrap"><table class="tx-table">
    <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th><span class="visually-hidden">Actions</span></th></tr></thead>
    <tbody>${transactionRows(filtered)}</tbody>
  </table></div>`;
}

export function filterTransactions(list, filter) {
  const q = (filter.query || '').trim().toLowerCase();
  return [...list]
    .filter((t) => filter.category === 'all' || t.category === filter.category)
    .filter((t) => q === '' || t.desc.toLowerCase().includes(q))
    .sort((a, b) => (a.date === b.date ? (a.id < b.id ? 1 : -1) : a.date < b.date ? 1 : -1));
}

export function renderTransactions(ctx) {
  const editing = ctx.editTxId ? ctx.transactions.find((t) => t.id === ctx.editTxId) : null;
  const defaultDate = defaultTxDate(ctx.month);
  const lastDay = new Date(Number(ctx.month.slice(0, 4)), Number(ctx.month.slice(5, 7)), 0).getDate();
  const maxDate = `${ctx.month}-${String(lastDay).padStart(2, '0')}`;
  return `<h1>Transactions — ${esc(monthLabel(ctx.month))}</h1>
  <p class="lede">Every purchase and paycheck, newest first. Add one, fix a mistake, or delete an entry — the dashboard, budgets and reports all update at once.</p>
  <section class="card">
    <h2>${editing ? `Edit transaction — ${esc(editing.desc)}` : 'Add a transaction'}</h2>
    <form id="txForm" class="form-grid">
      <label>Date <input type="date" name="date" required min="${ctx.month}-01" max="${maxDate}" value="${editing ? esc(editing.date) : defaultDate}"></label>
      <label>Description <input type="text" name="desc" required maxlength="80" placeholder="What was it?" value="${editing ? esc(editing.desc) : ''}"></label>
      <label>Category
        <select name="category">
          <option value="income" ${editing && editing.category === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${editing ? (editing.category === c.id ? 'selected' : '') : c.id === 'groceries' ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
      </label>
      <label>Amount ($) <input type="number" name="amount" required min="0.01" step="0.01" placeholder="0.00" value="${editing ? Math.abs(editing.amount).toFixed(2) : ''}"></label>
      <label>Type
        <select name="kind">
          <option value="expense" ${editing && editing.amount < 0 ? 'selected' : ''}>Expense</option>
          <option value="income" ${editing && editing.amount > 0 ? 'selected' : ''}>Income</option>
        </select>
      </label>
      <span class="form-actions">
        <button class="btn primary" type="submit">${editing ? 'Save changes' : 'Add transaction'}</button>
        ${editing ? `<button class="btn" type="button" data-action="cancel-edit">Cancel</button>` : ''}
      </span>
    </form>
    <p class="muted">Saved in this browser only — nothing leaves your device.</p>
  </section>
  <section class="card">
    <h2>All transactions</h2>
    <div class="filters">
      <label>Category
        <select id="txCategoryFilter">
          <option value="all">All categories</option>
          <option value="income" ${ctx.txFilter.category === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${ctx.txFilter.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
      </label>
      <label>Search <input type="search" id="txSearch" placeholder="Search descriptions…" value="${esc(ctx.txFilter.query || '')}"></label>
    </div>
    <div id="txList">${transactionListHtml(ctx)}</div>
  </section>
  <p><button class="btn" type="button" data-action="reset-data">Reset to the sample data</button></p>`;
}

export function defaultTxDate(monthId) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  if (`${yyyy}-${mm}` === monthId) return `${yyyy}-${mm}-${String(today.getDate()).padStart(2, '0')}`;
  return `${monthId}-01`;
}

// ---------- budgets ----------

export function renderBudgets(ctx) {
  const summary = monthSummary(ctx.transactions, ctx.month);
  const totals = categoryTotals(ctx.transactions, ctx.budgets, ctx.month);
  const totalBudget = totals.reduce((s, t) => s + t.budget, 0);
  const totalRemaining = totalBudget - summary.spent;
  return `<h1>Budgets — ${esc(monthLabel(ctx.month))}</h1>
  <p class="lede">What the household planned to spend, what it actually spent, and what is left. Change any budget figure and press Enter — it is saved at once.</p>
  <section class="stats" aria-label="Budget totals">
    <article class="stat"><span class="stat-label">Total budget</span><strong class="stat-value">${money(totalBudget)}</strong><span class="stat-note">${totals.length} categories</span></article>
    <article class="stat"><span class="stat-label">Spent</span><strong class="stat-value expense">${money(summary.spent)}</strong><span class="stat-note">${((summary.spent / totalBudget) * 100).toFixed(1)}% of the budget</span></article>
    <article class="stat"><span class="stat-label">Remaining</span><strong class="stat-value">${money(totalRemaining)}</strong><span class="stat-note">left to spend</span></article>
    <article class="stat"><span class="stat-label">Over budget</span><strong class="stat-value">${totals.filter((t) => t.pct > 100).length} categor${totals.filter((t) => t.pct > 100).length === 1 ? 'y' : 'ies'}</strong><span class="stat-note">of ${totals.length}</span></article>
  </section>
  <section class="card">
    <h2>Monthly budget: ${money(totalBudget)}</h2>
    <p class="muted">Spent ${money(summary.spent)} · <strong>${money(totalRemaining)} left</strong> across ${totals.length} categories. Budgets repeat every month.</p>
    <div class="table-wrap"><table class="budget-table">
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Remaining</th><th>Progress</th><th>Status</th></tr></thead>
      <tbody>
        ${totals
          .map((t) => {
            const st = budgetStatus(t);
            return `<tr class="${st.cls === 'over' ? 'row-over' : ''}">
              <td><span class="dot" style="background:${t.color}"></span> ${esc(t.name)}</td>
              <td class="num"><label class="visually-hidden" for="budget-${t.id}">Budget for ${esc(t.name)}</label><input class="budget-input" id="budget-${t.id}" type="number" min="0" step="1" value="${t.budget}" data-budget-for="${t.id}"> </td>
              <td class="num">${money(t.spent)}</td>
              <td class="num ${t.remaining < 0 ? 'expense' : ''}">${money(t.remaining)}</td>
              <td class="bar-cell">${progressBar(t.pct, st.cls)}<span class="cat-pct">${t.pct.toFixed(0)}%</span></td>
              <td><span class="status ${st.cls}">${st.label}</span></td>
            </tr>`;
          })
          .join('')}
      </tbody>
      <tfoot><tr><th>Total</th><th class="num">${money(totalBudget)}</th><th class="num">${money(summary.spent)}</th><th class="num">${money(totalRemaining)}</th><th colspan="2"></th></tr></tfoot>
    </table></div>
  </section>`;
}

// ---------- goals ----------

export function renderGoals(ctx) {
  const totalSaved = ctx.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = ctx.goals.reduce((s, g) => s + g.target, 0);
  return `<h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} set aside of ${money(totalTarget)} across ${ctx.goals.length} goals. Add money to a goal whenever there is some to spare — the total updates right away.</p>
  <div class="goal-grid">
    ${ctx.goals
      .map((g) => {
        const pct = (g.saved / g.target) * 100;
        const done = g.saved >= g.target;
        return `<article class="card goal-card">
          <h2>${esc(g.name)}</h2>
          <p class="muted">${esc(g.note || '')}</p>
          <p class="goal-figures"><strong>${money(g.saved)}</strong> of ${money(g.target)} <span class="muted">· ${pct.toFixed(1)}%</span></p>
          ${progressBar(pct, done ? 'done' : 'goal')}
          <p class="muted">${done ? 'Goal reached — well done.' : `${money(g.target - g.saved)} to go.`}</p>
          <form class="add-funds" data-goal-form="${esc(g.id)}">
            <label class="visually-hidden" for="funds-${esc(g.id)}">Add to ${esc(g.name)}</label>
            <input id="funds-${esc(g.id)}" type="number" min="0.01" step="0.01" placeholder="Amount $" required>
            <button class="btn primary" type="submit">Add funds</button>
          </form>
          <button class="btn small danger" type="button" data-action="delete-goal" data-id="${esc(g.id)}">Delete goal</button>
        </article>`;
      })
      .join('')}
    <article class="card goal-card new-goal">
      <h2>Start a new goal</h2>
      <p class="muted">A holiday, a repair, a rainy-day fund — whatever the household is saving for next.</p>
      <form id="goalForm" class="form-stack">
        <label>Name <input type="text" name="name" required maxlength="60" placeholder="e.g. New washing machine"></label>
        <label>Target ($) <input type="number" name="target" required min="1" step="1" placeholder="1000"></label>
        <label>Already saved ($) <input type="number" name="saved" min="0" step="0.01" placeholder="0"></label>
        <button class="btn primary" type="submit">Add goal</button>
      </form>
    </article>
  </div>`;
}

// ---------- reports ----------

function barChart(rows, maxValue) {
  // Horizontal bars as inline SVG: no chart library, no network, just shapes.
  const rowH = 34;
  const labelW = 118;
  const valueW = 74;
  const chartW = 560;
  const height = rows.length * rowH + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = maxValue > 0 ? ((chartW - labelW - valueW - 12) * r.spent) / maxValue : 0;
      return `<text x="0" y="${y + 15}" class="chart-label">${esc(r.name)}</text>
        <rect x="${labelW}" y="${y}" width="${Math.max(2, w).toFixed(1)}" height="20" rx="4" fill="${r.color}"></rect>
        <text x="${labelW + Math.max(2, w) + 8}" y="${y + 15}" class="chart-value">${money(r.spent)}</text>`;
    })
    .join('');
  return `<svg class="chart" viewBox="0 0 ${chartW} ${height}" role="img" aria-label="Spending by category bar chart">${bars}</svg>`;
}

export function renderReports(ctx) {
  const summary = monthSummary(ctx.transactions, ctx.month);
  const totals = categoryTotals(ctx.transactions, ctx.budgets, ctx.month);
  const ranked = [...totals].sort((a, b) => b.spent - a.spent);
  const top10 = ranked.slice(0, 10);
  const maxSpent = top10.length ? top10[0].spent : 0;
  const otherMonthId = ctx.month === '2026-11' ? '2026-10' : '2026-11';
  const other = monthSummary(ctx.transactions, otherMonthId);
  const totalBudget = totals.reduce((s, t) => s + t.budget, 0);
  const otherTotals = categoryTotals(ctx.transactions, ctx.budgets, otherMonthId);
  const rises = totals
    .map((t) => ({ name: t.name, delta: t.spent - (otherTotals.find((o) => o.id === t.id) || { spent: 0 }).spent }))
    .filter((d) => d.delta > 0)
    .sort((a, b) => b.delta - a.delta);
  const riseNote =
    rises.length >= 2
      ? `Spending rose ${money(summary.spent - other.spent)} on ${esc(monthLabel(otherMonthId))}, mostly ${esc(rises[0].name.toLowerCase())} (+${money(rises[0].delta)}) and ${esc(rises[1].name.toLowerCase())} (+${money(rises[1].delta)}).`
      : rises.length === 1
        ? `Spending rose ${money(summary.spent - other.spent)} on ${esc(monthLabel(otherMonthId))}, mostly ${esc(rises[0].name.toLowerCase())} (+${money(rises[0].delta)}).`
        : `Spending fell ${money(other.spent - summary.spent)} on ${esc(monthLabel(otherMonthId))}.`;
  const incomeBar = summary.income > 0 ? 100 : 0;
  const expenseBar = summary.income > 0 ? (summary.spent / summary.income) * 100 : 0;

  return `<h1>Reports — ${esc(monthLabel(ctx.month))}</h1>
  <p class="lede">Where the money actually went this month, and how it compares with ${esc(monthLabel(otherMonthId))}.</p>
  <div class="grid-two">
    <section class="card">
      <h2>Spending by category</h2>
      ${barChart(top10, maxSpent)}
      <p class="muted">The ten biggest categories. Housing is the largest single cost at ${money(ranked[0].spent)} — ${((ranked[0].spent / summary.spent) * 100).toFixed(1)}% of all spending.</p>
    </section>
    <section class="card">
      <h2>Income vs expenses</h2>
      <div class="compare">
        <div class="compare-row"><span>Income</span><div class="bar"><span class="bar-fill income-bar" style="width:${incomeBar.toFixed(1)}%"></span></div><strong>${money(summary.income)}</strong></div>
        <div class="compare-row"><span>Expenses</span><div class="bar"><span class="bar-fill expense-bar" style="width:${expenseBar.toFixed(1)}%"></span></div><strong>${money(summary.spent)}</strong></div>
      </div>
      <p class="muted">Expenses are ${expenseBar.toFixed(1)}% of income, leaving ${money(summary.balance)} — a ${summary.savingsRate.toFixed(1)}% savings rate.</p>
      <h2 class="subhead">Month to month</h2>
      <table class="mini-table">
        <thead><tr><th></th><th class="num">${esc(monthLabel(otherMonthId))}</th><th class="num">${esc(monthLabel(ctx.month))}</th><th class="num">Change</th></tr></thead>
        <tbody>
          <tr><td>Income</td><td class="num">${money(other.income)}</td><td class="num">${money(summary.income)}</td><td class="num">${money(summary.income - other.income)}</td></tr>
          <tr><td>Expenses</td><td class="num">${money(other.spent)}</td><td class="num">${money(summary.spent)}</td><td class="num ${summary.spent > other.spent ? 'expense' : 'income'}">${summary.spent > other.spent ? '+' : ''}${money(summary.spent - other.spent)}</td></tr>
          <tr><td>Balance</td><td class="num">${money(other.balance)}</td><td class="num">${money(summary.balance)}</td><td class="num ${summary.balance > other.balance ? 'income' : 'expense'}">${summary.balance > other.balance ? '+' : ''}${money(summary.balance - other.balance)}</td></tr>
          <tr><td>Savings rate</td><td class="num">${other.savingsRate.toFixed(1)}%</td><td class="num">${summary.savingsRate.toFixed(1)}%</td><td class="num">${(summary.savingsRate - other.savingsRate).toFixed(1)} pts</td></tr>
        </tbody>
      </table>
      <p class="muted">${riseNote}</p>
    </section>
  </div>
  <section class="card">
    <h2>Every category</h2>
    <div class="table-wrap"><table class="budget-table">
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Remaining</th><th class="num">Share of spending</th></tr></thead>
      <tbody>
        ${ranked
          .map(
            (t) => `<tr>
              <td><span class="dot" style="background:${t.color}"></span> ${esc(t.name)}</td>
              <td class="num">${money(t.budget)}</td>
              <td class="num">${money(t.spent)}</td>
              <td class="num ${t.remaining < 0 ? 'expense' : ''}">${money(t.remaining)}</td>
              <td class="num">${summary.spent > 0 ? ((t.spent / summary.spent) * 100).toFixed(1) : '0.0'}%</td>
            </tr>`,
          )
          .join('')}
      </tbody>
      <tfoot><tr><th>Total</th><th class="num">${money(totalBudget)}</th><th class="num">${money(summary.spent)}</th><th class="num">${money(totalBudget - summary.spent)}</th><th class="num">100.0%</th></tr></tfoot>
    </table></div>
  </section>`;
}

// ---------- 404 ----------

export function renderMissing() {
  return `<h1>Page not found</h1>
  <p class="lede">That page does not exist in HomeLedger.</p>
  <p><a class="link" href="#/">Back to the dashboard →</a></p>`;
}

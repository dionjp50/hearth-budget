// Dashboard view: the month at a glance. Four summary cards, the
// category bars, the bills still to pay, and the five latest
// transactions. The daily allowance card is the focal point.

import { CATEGORIES, plannedTotal } from "./seed.js";
import { formatUSD, monthLabel, daysLeft, dailyAllowance, shortDate } from "./money.js";
import { store } from "./store.js";
import { categoryBars } from "./charts.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function monthNav(key, year, month) {
  return (
    '<div class="month-nav" role="group" aria-label="Change month">' +
    '<button class="btn secondary small" type="button" data-nav-month="-1">Earlier</button>' +
    "<strong>" + monthLabel(year, month) + "</strong>" +
    '<button class="btn secondary small" type="button" data-nav-month="1">Later</button>' +
    "</div>"
  );
}

export function renderDashboard(key, year, month) {
  const today = new Date();
  const totals = store.monthTotals(key);
  const planned = plannedTotal();
  const remaining = planned - totals.spent;
  const left = daysLeft(year, month, today);
  const allowance = dailyAllowance(planned, totals.spent, left);
  const bills = store.billsFor(key);
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((sum, b) => sum + b.amount, 0);
  const recent = store.transactionsFor(key).slice(0, 5);

  let allowanceBody;
  if (left === 0) {
    allowanceBody =
      '<div class="amount">' + formatUSD(remaining) + '</div>' +
      '<div class="sub">Month closed. ' + (remaining >= 0 ? "Under the plan by " + formatUSD(remaining) + "." : "Over the plan by " + formatUSD(-remaining) + ".") + "</div>";
  } else {
    allowanceBody =
      '<div class="amount">' + formatUSD(allowance) + " a day</div>" +
      '<div class="sub">' + left + (left === 1 ? " day" : " days") + " left in " + monthLabel(year, month) +
      ", " + formatUSD(Math.max(0, remaining)) + " of the plan still unspent.</div>";
  }

  const billRows = unpaid.length === 0
    ? '<p class="panel-note">Every bill this month is paid.</p>'
    : "<ul>" + unpaid.map((b) =>
        "<li><strong>" + escapeHtml(b.name) + "</strong> " + formatUSD(b.amount) +
        ' <span class="bill-paid-note">due day ' + b.dueDay + "</span></li>").join("") + "</ul>" +
      '<p class="panel-note">' + formatUSD(unpaidTotal) + " still to pay across " + unpaid.length +
      (unpaid.length === 1 ? " bill." : " bills.") + ' <a href="#/bills">See all bills</a></p>';

  const recentRows = recent.length === 0
    ? '<div class="empty-state"><p>No transactions yet this month.</p><p><a class="btn" href="#/transactions">Add the first one</a></p></div>'
    : '<div class="table-scroll"><table class="data"><thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead><tbody>' +
      recent.map((t) =>
        "<tr><td>" + shortDate(t.date) + "</td><td>" + escapeHtml(t.label) +
        '<span class="tx-note">' + (t.kind === "income" ? "Income" : escapeHtml(categoryLabel(t.category))) + "</span></td>" +
        '<td class="num">' + (t.kind === "income" ? "+" : "-") + formatUSD(t.amount) + "</td></tr>").join("") +
      '</tbody></table></div><p class="panel-note"><a href="#/transactions">See all transactions</a></p>';

  return (
    '<div class="page-head"><div><h1>' + monthLabel(year, month) + '</h1>' +
    "<p>Income, spending and what is left, for one household month.</p></div>" +
    monthNav(key, year, month) + "</div>" +

    '<section class="summary-grid" aria-label="Month summary">' +
    '<div class="summary-card"><div class="label">Income in</div><div class="amount">' + formatUSD(totals.income) + '</div><div class="sub">Paycheck and side work.</div></div>' +
    '<div class="summary-card"><div class="label">Spent so far</div><div class="amount out">' + formatUSD(totals.spent) + '</div><div class="sub">Across ' + totals.count + " transactions.</div></div>" +
    '<div class="summary-card"><div class="label">Plan left</div><div class="amount">' + formatUSD(remaining) + '</div><div class="sub">Of a ' + formatUSD(planned) + " monthly plan.</div></div>" +
    '<div class="summary-card allowance"><div class="label">Daily allowance</div>' + allowanceBody + "</div>" +
    "</section>" +

    '<div class="sections"><section class="panel" aria-labelledby="spending-title">' +
    '<h2 id="spending-title">Spending by category</h2>' +
    '<p class="panel-note">Bars show what is spent against the monthly plan for each category.</p>' +
    categoryBars(totals.byCategory) +
    '<p class="panel-note"><a href="#/categories">Change a category budget</a></p>' +
    "</section>" +

    '<div><section class="panel" aria-labelledby="bills-title">' +
    '<h2 id="bills-title">Bills still to pay</h2>' + billRows +
    "</section>" +

    '<section class="panel" aria-labelledby="recent-title">' +
    '<h2 id="recent-title">Latest transactions</h2>' +
    recentRows +
    "</section></div></div>"
  );
}

function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

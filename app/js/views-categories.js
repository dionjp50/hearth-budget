// Categories view: every category's budget next to what the month
// has spent in it, with one form that saves new budget figures.

import { CATEGORIES } from "./seed.js";
import { formatUSD, monthLabel, parseAmount } from "./money.js";
import { store } from "./store.js";
import { categoryBars } from "./charts.js";

export function renderCategories(key, year, month) {
  const totals = store.monthTotals(key);
  const fields = CATEGORIES.map((c) => {
    const spent = totals.byCategory[c.id] || 0;
    return (
      '<div class="field"><label for="budget-' + c.id + '">' + c.label + " budget, dollars</label>" +
      '<input id="budget-' + c.id + '" name="budget-' + c.id + '" type="text" inputmode="decimal" value="' + store.budgetFor(c.id) + '" autocomplete="off">' +
      '<div class="bar-foot">Spent ' + formatUSD(spent) + " so far this month.</div></div>"
    );
  }).join("");

  return (
    '<div class="page-head"><div><h1>Categories</h1>' +
    "<p>What each part of the household costs in " + monthLabel(year, month) + ", and what it is allowed to cost.</p></div>" +
    '<div class="month-nav" role="group" aria-label="Change month">' +
    '<button class="btn secondary small" type="button" data-nav-month="-1">Earlier</button>' +
    "<strong>" + monthLabel(year, month) + "</strong>" +
    '<button class="btn secondary small" type="button" data-nav-month="1">Later</button>' +
    "</div></div>" +

    '<div class="sections"><section class="panel" aria-labelledby="spending-title">' +
    '<h2 id="spending-title">Spent against budget</h2>' +
    '<p class="panel-note">Bars use the budgets on this page. A terracotta bar is over its budget.</p>' +
    categoryBars(totals.byCategory) +
    "</section>" +

    '<section class="panel" aria-labelledby="budget-title">' +
    '<h2 id="budget-title">Change the budgets</h2>' +
    '<p class="panel-note">Budgets apply to every month. Save once and the bars, the plan and the daily allowance all use the new figures.</p>' +
    '<form id="budget-form" novalidate>' + fields +
    '<p class="form-error" id="budget-error" hidden></p>' +
    '<p class="form-ok" id="budget-ok" hidden>Budgets saved.</p>' +
    '<button class="btn" type="submit">Save budgets</button>' +
    "</form></section></div>"
  );
}

export function readBudgets(form) {
  const data = new FormData(form);
  const updates = {};
  for (const c of CATEGORIES) {
    const value = parseAmount(data.get("budget-" + c.id));
    if (value === null || value < 0) {
      return { error: "Enter a number of zero or more for " + c.label + "." };
    }
    updates[c.id] = value;
  }
  return { updates };
}

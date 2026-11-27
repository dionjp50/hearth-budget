// Plan view: the month's arithmetic in one place, the savings
// target, a plain guide to the daily allowance, and the reset that
// brings the sample month back.

import { CATEGORIES, plannedTotal } from "./seed.js";
import { formatUSD, monthLabel, dailyAllowance, daysLeft, parseAmount } from "./money.js";
import { store } from "./store.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderPlan(key, year, month) {
  const today = new Date();
  const totals = store.monthTotals(key);
  const planned = plannedTotal();
  const savings = store.state.savingsTarget;
  const unassigned = totals.income - planned - savings;
  const left = daysLeft(year, month, today);
  const allowance = dailyAllowance(planned, totals.spent, left);

  const planRows = CATEGORIES.map((c) =>
    '<div class="plan-total"><span>' + escapeHtml(c.label) + "</span><span>" + formatUSD(store.budgetFor(c.id)) + "</span></div>"
  ).join("");

  return (
    '<div class="page-head"><div><h1>Monthly plan</h1>' +
    "<p>Where the money for " + monthLabel(year, month) + " is meant to go, before it is spent.</p></div>" +
    '<div class="month-nav" role="group" aria-label="Change month">' +
    '<button class="btn secondary small" type="button" data-nav-month="-1">Earlier</button>' +
    "<strong>" + monthLabel(year, month) + "</strong>" +
    '<button class="btn secondary small" type="button" data-nav-month="1">Later</button>' +
    "</div></div>" +

    '<div class="sections"><section class="panel" aria-labelledby="plan-title">' +
    '<h2 id="plan-title">The plan for ' + monthLabel(year, month) + "</h2>" +
    '<div class="plan-total"><span>Income expected</span><span>' + formatUSD(totals.income) + "</span></div>" +
    planRows +
    '<div class="plan-total"><span>Planned spending</span><span>' + formatUSD(planned) + "</span></div>" +
    '<div class="plan-total"><span>Set aside for savings</span><span>' + formatUSD(savings) + "</span></div>" +
    '<div class="plan-total"><span>Left unassigned</span><span>' + formatUSD(unassigned) + "</span></div>" +
    '<p class="panel-note">Unassigned money is the buffer. When an unexpected cost lands, it comes out of this line first, so the daily allowance does not collapse.</p>' +
    '<form id="savings-form" novalidate><div class="field"><label for="savings-amount">Savings target, dollars a month</label>' +
    '<input id="savings-amount" name="amount" type="text" inputmode="decimal" value="' + savings + '" autocomplete="off"></div>' +
    '<p class="form-error" id="savings-error" hidden></p>' +
    '<p class="form-ok" id="savings-ok" hidden>Savings target saved.</p>' +
    '<button class="btn" type="submit">Save savings target</button></form>' +
    "</section>" +

    '<div><section class="panel guide" aria-labelledby="guide-title">' +
    '<h2 id="guide-title">How the daily allowance works</h2>' +
    "<p>The daily allowance is the money left in the plan, divided by the days left in the month. It is recalculated every day, so it stays honest as the month runs down.</p>" +
    "<p>Right now the plan is " + formatUSD(planned) + ", spending so far is " + formatUSD(totals.spent) +
    ", and " + left + (left === 1 ? " day" : " days") + " remain, so the allowance is " + formatUSD(allowance) +
    " a day. Spend less than that on a quiet day and the allowance for the days after it rises a little. Spend more and it falls.</p>" +
    "<p>Fixed bills and savings sit outside the allowance on purpose. Rent, power and the savings transfer are already in the plan, so the allowance only has to cover the spending that still moves day to day: groceries, transport, dining and the rest.</p>" +
    "<h3>Three habits that keep it working</h3>" +
    "<p>Record spending the same day it happens, so the allowance never works from stale figures. Check the bills list once a week, so nothing due slips past. And when an unexpected cost appears, take it from the unassigned line first, not from next week's groceries.</p>" +
    "</section>" +

    '<section class="panel" aria-labelledby="reset-title">' +
    '<h2 id="reset-title">Start over</h2>' +
    '<p class="panel-note">Reset clears every transaction, bill change and budget edit made on this device and brings back the sample month.</p>' +
    '<button class="btn danger" type="button" data-reset>Reset to the sample month</button>' +
    "</section></div></div>"
  );
}

export function readSavings(form) {
  const value = parseAmount(new FormData(form).get("amount"));
  if (value === null || value < 0) {
    return { error: "Enter a savings target of zero or more, for example 800." };
  }
  return { amount: value };
}

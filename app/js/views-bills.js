// Bills view: the month's recurring bills, each with a paid state
// the user can flip, plus a form to add a bill of their own.

import { formatUSD, monthLabel, parseAmount } from "./money.js";
import { store } from "./store.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderBills(key, year, month) {
  const bills = store.billsFor(key);
  const total = bills.reduce((sum, b) => sum + b.amount, 0);
  const paidTotal = bills.filter((b) => b.paid).reduce((sum, b) => sum + b.amount, 0);
  const dueTotal = total - paidTotal;

  const rows = bills.map((b) =>
    "<tr><td><strong>" + escapeHtml(b.name) + "</strong></td>" +
    '<td class="bill-due">Day ' + b.dueDay + "</td>" +
    '<td class="num">' + formatUSD(b.amount) + "</td>" +
    '<td><span class="tag ' + (b.paid ? "paid" : "due") + '">' + (b.paid ? "Paid" : "Not yet") + "</span></td>" +
    '<td><button type="button" class="btn secondary small" data-toggle-bill="' + b.id + '">' +
    (b.paid ? "Mark unpaid" : "Mark paid") + "</button></td></tr>"
  ).join("");

  const body = bills.length === 0
    ? '<div class="empty-state"><p>No bills listed for this month.</p><p>Add the first one with the form below.</p></div>'
    : '<div class="table-scroll"><table class="data"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
      rows + "</tbody></table></div>";

  return (
    '<div class="page-head"><div><h1>Recurring bills</h1>' +
    "<p>Rent, utilities and subscriptions for " + monthLabel(year, month) + ", listed once and marked when paid.</p></div>" +
    '<div class="month-nav" role="group" aria-label="Change month">' +
    '<button class="btn secondary small" type="button" data-nav-month="-1">Earlier</button>' +
    "<strong>" + monthLabel(year, month) + "</strong>" +
    '<button class="btn secondary small" type="button" data-nav-month="1">Later</button>' +
    "</div></div>" +

    '<section class="summary-grid" aria-label="Bills summary">' +
    '<div class="summary-card"><div class="label">Bills this month</div><div class="amount">' + formatUSD(total) + '</div><div class="sub">' + bills.length + " recurring bills.</div></div>" +
    '<div class="summary-card"><div class="label">Paid</div><div class="amount">' + formatUSD(paidTotal) + '</div><div class="sub">' + bills.filter((b) => b.paid).length + " of " + bills.length + " marked paid.</div></div>" +
    '<div class="summary-card"><div class="label">Still to pay</div><div class="amount out">' + formatUSD(dueTotal) + '</div><div class="sub">Due before the month ends.</div></div>' +
    "</section>" +

    '<section class="panel" aria-labelledby="bills-title"><h2 id="bills-title">All bills</h2>' + body + "</section>" +

    '<section class="panel" aria-labelledby="add-bill-title">' +
    '<h2 id="add-bill-title">Add a bill</h2>' +
    '<p class="panel-note">It joins the list for ' + monthLabel(year, month) + ".</p>" +
    '<form id="add-bill-form" novalidate>' +
    '<div class="form-row">' +
    '<div class="field"><label for="bill-name">Bill name</label><input id="bill-name" name="name" type="text" required maxlength="60" placeholder="Water" autocomplete="off"></div>' +
    '<div class="field"><label for="bill-amount">Amount in dollars</label><input id="bill-amount" name="amount" type="text" inputmode="decimal" required placeholder="42.10" autocomplete="off"></div>' +
    "</div>" +
    '<div class="field"><label for="bill-day">Due day of the month</label><input id="bill-day" name="day" type="number" min="1" max="31" required placeholder="8" autocomplete="off"></div>' +
    '<p class="form-error" id="bill-error" hidden></p>' +
    '<p class="form-ok" id="bill-ok" hidden>Bill added.</p>' +
    '<button class="btn" type="submit">Add bill</button>' +
    "</form></section>"
  );
}

export function buildBill(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const amount = parseAmount(data.get("amount"));
  const day = Number.parseInt(String(data.get("day") || ""), 10);
  if (!name) return { error: "Give the bill a name, for example Water." };
  if (amount === null || amount <= 0) return { error: "Enter an amount above zero, for example 42.10." };
  if (!Number.isInteger(day) || day < 1 || day > 31) return { error: "Enter a due day from 1 to 31." };
  return {
    bill: {
      id: "user-bill-" + Date.now().toString(36),
      name,
      amount,
      dueDay: day,
      paid: false,
    },
  };
}

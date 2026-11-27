// Transactions view: the full month list with filters, plus the form
// that adds income or an expense. Filters hide rows in place so the
// search box keeps focus while typing.

import { CATEGORIES } from "./seed.js";
import { formatUSD, monthLabel, shortDate, parseAmount } from "./money.js";
import { store } from "./store.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function categoryOptions(selected) {
  return CATEGORIES.map((c) =>
    '<option value="' + c.id + '"' + (c.id === selected ? " selected" : "") + ">" + escapeHtml(c.label) + "</option>").join("");
}

export function renderTransactions(key, year, month) {
  const list = store.transactionsFor(key);
  const totals = store.monthTotals(key);

  const rows = list.map((t) => {
    const label = t.kind === "income" ? "Income" : categoryLabel(t.category);
    return (
      '<tr data-kind="' + t.kind + '" data-category="' + t.category + '" data-label="' + escapeHtml(t.label.toLowerCase()) + '">' +
      "<td>" + shortDate(t.date) + "</td>" +
      "<td>" + escapeHtml(t.label) + '<span class="tx-note">' + escapeHtml(label) + "</span></td>" +
      '<td><span class="tag' + (t.kind === "income" ? "" : " out") + '">' + (t.kind === "income" ? "In" : "Out") + "</span></td>" +
      '<td class="num">' + (t.kind === "income" ? "+" : "-") + formatUSD(t.amount) + "</td>" +
      '<td><button type="button" class="link-button" data-delete-tx="' + t.id + '" aria-label="Delete ' + escapeHtml(t.label) + '">Delete</button></td>' +
      "</tr>"
    );
  }).join("");

  const body = list.length === 0
    ? '<div class="empty-state"><p>No transactions yet in ' + monthLabel(year, month) + '.</p><p>Add the first one with the form below.</p></div>'
    : '<div class="table-scroll"><table class="data"><thead><tr><th>Date</th><th>What</th><th>Type</th><th class="num">Amount</th><th><span class="tx-note">Action</span></th></tr></thead>' +
      "<tbody id=\"tx-rows\">" + rows + "</tbody></table></div>" +
      '<p class="panel-note" id="tx-count">' + list.length + " transactions. Income " + formatUSD(totals.income) +
      ", spent " + formatUSD(totals.spent) + ".</p>" +
      '<p class="panel-note" id="tx-no-match" hidden>No transactions match those filters.</p>';

  return (
    '<div class="page-head"><div><h1>Transactions</h1>' +
    "<p>Every dollar in and out for " + monthLabel(year, month) + ".</p></div>" +
    '<div class="month-nav" role="group" aria-label="Change month">' +
    '<button class="btn secondary small" type="button" data-nav-month="-1">Earlier</button>' +
    "<strong>" + monthLabel(year, month) + "</strong>" +
    '<button class="btn secondary small" type="button" data-nav-month="1">Later</button>' +
    "</div></div>" +

    '<section class="panel" aria-labelledby="add-title">' +
    '<h2 id="add-title">Add a transaction</h2>' +
    '<p class="panel-note">It lands in ' + monthLabel(year, month) + " and saves on this device.</p>" +
    '<form id="add-tx-form" novalidate>' +
    '<div class="form-row">' +
    '<div class="field"><label for="tx-label">What was it</label><input id="tx-label" name="label" type="text" required maxlength="80" placeholder="Green Valley Market" autocomplete="off"></div>' +
    '<div class="field"><label for="tx-amount">Amount in dollars</label><input id="tx-amount" name="amount" type="text" inputmode="decimal" required placeholder="42.50" autocomplete="off"></div>' +
    "</div>" +
    '<div class="form-row">' +
    '<div class="field"><label for="tx-kind">Money in or out</label><select id="tx-kind" name="kind"><option value="expense">Money out (expense)</option><option value="income">Money in (income)</option></select></div>' +
    '<div class="field"><label for="tx-category">Category</label><select id="tx-category" name="category">' + categoryOptions("groceries") + "</select></div>" +
    "</div>" +
    '<div class="form-row">' +
    '<div class="field"><label for="tx-date">Date</label><input id="tx-date" name="date" type="date" required></div>' +
    '<div class="field"><label for="tx-note">Note, optional</label><input id="tx-note" name="note" type="text" maxlength="80" placeholder="Weekly shop" autocomplete="off"></div>' +
    "</div>" +
    '<p class="form-error" id="tx-error" hidden></p>' +
    '<p class="form-ok" id="tx-ok" hidden>Saved.</p>' +
    '<button class="btn" type="submit">Add transaction</button>' +
    "</form></section>" +

    '<section class="panel" aria-labelledby="list-title">' +
    '<h2 id="list-title">This month</h2>' +
    '<div class="filters">' +
    '<div class="field"><label for="filter-kind">Show</label><select id="filter-kind"><option value="all">All</option><option value="income">Money in</option><option value="expense">Money out</option></select></div>' +
    '<div class="field"><label for="filter-category">Category</label><select id="filter-category"><option value="all">All categories</option>' + categoryOptions("") + "</select></div>" +
    '<div class="field"><label for="filter-search">Search</label><input id="filter-search" type="search" placeholder="Shop or bill name" autocomplete="off"></div>' +
    "</div>" + body + "</section>"
  );
}

export function applyTxFilters() {
  const kind = document.getElementById("filter-kind");
  const category = document.getElementById("filter-category");
  const search = document.getElementById("filter-search");
  const rows = document.querySelectorAll("#tx-rows tr");
  if (!kind || !category || !search) return;
  const needle = search.value.trim().toLowerCase();
  let visible = 0;
  rows.forEach((row) => {
    const okKind = kind.value === "all" || row.dataset.kind === kind.value;
    const okCat = category.value === "all" || row.dataset.category === category.value;
    const okText = needle === "" || row.dataset.label.includes(needle);
    const show = okKind && okCat && okText;
    row.hidden = !show;
    if (show) visible += 1;
  });
  const noMatch = document.getElementById("tx-no-match");
  if (noMatch) noMatch.hidden = visible !== 0;
  const count = document.getElementById("tx-count");
  if (count) count.hidden = visible === 0;
}

export function buildTransaction(form) {
  const data = new FormData(form);
  const label = String(data.get("label") || "").trim();
  const amount = parseAmount(data.get("amount"));
  const kind = data.get("kind") === "income" ? "income" : "expense";
  const category = kind === "income" ? "income" : String(data.get("category") || "groceries");
  const date = String(data.get("date") || "");
  const note = String(data.get("note") || "").trim();
  if (!label) return { error: "Give the transaction a name, for example Green Valley Market." };
  if (amount === null || amount <= 0) return { error: "Enter an amount above zero, for example 42.50." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "Pick a date for the transaction." };
  return {
    tx: {
      id: "user-" + Date.now().toString(36),
      date,
      label: note ? label + " (" + note + ")" : label,
      category,
      amount,
      kind,
    },
  };
}

function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

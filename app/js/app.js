// App: hash router and event wiring. One view renders at a time from
// the store, and every control on the page works through the delegated
// handlers below: month steps, bill toggles, deletes, reset, and the
// four forms (add transaction, add bill, save budgets, save savings).

import { CURRENT_YEAR, CURRENT_MONTH } from "./seed.js";
import { monthKey, monthLabel } from "./money.js";
import { store, currentMonthKey, shiftMonth } from "./store.js";
import { renderDashboard } from "./views-dashboard.js";
import { renderTransactions, applyTxFilters, buildTransaction } from "./views-transactions.js";
import { renderBills, buildBill } from "./views-bills.js";
import { renderCategories, readBudgets } from "./views-categories.js";
import { renderPlan, readSavings } from "./views-plan.js";

const view = document.getElementById("view");
let month = currentMonthKey();

function monthParts(key) {
  const parts = key.split("-");
  return { year: Number(parts[0]), month: Number(parts[1]) - 1 };
}

function route() {
  const hash = window.location.hash || "#/";
  const name = hash.replace(/^#\/?/, "").split("/")[0] || "dashboard";
  const { year, month: m } = monthParts(month);
  let html;
  if (name === "transactions") html = renderTransactions(month, year, m);
  else if (name === "bills") html = renderBills(month, year, m);
  else if (name === "categories") html = renderCategories(month, year, m);
  else if (name === "plan") html = renderPlan(month, year, m);
  else html = renderDashboard(month, year, m);
  view.innerHTML = html;
  document.title = "Hearth Budget: " + monthLabel(year, m);
  for (const link of document.querySelectorAll("[data-nav]")) {
    const active = (name === "dashboard" && link.dataset.nav === "dashboard") || link.dataset.nav === name;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const dateInput = document.getElementById("tx-date");
  if (dateInput && !dateInput.value) {
    const now = new Date();
    const inMonth = year === now.getFullYear() && m === now.getMonth();
    const day = inMonth ? now.getDate() : 1;
    dateInput.value = month + "-" + String(day).padStart(2, "0");
  }
  window.scrollTo(0, 0);
}

function rerender() {
  route();
}

function showMessage(errorEl, okEl, error, ok) {
  if (errorEl) {
    errorEl.hidden = !error;
    errorEl.textContent = error || "";
  }
  if (okEl) okEl.hidden = !ok;
}

view.addEventListener("click", (event) => {
  const step = event.target.closest("[data-nav-month]");
  if (step) {
    month = shiftMonth(month, Number(step.dataset.navMonth));
    rerender();
    return;
  }
  const del = event.target.closest("[data-delete-tx]");
  if (del) {
    store.deleteTransaction(del.dataset.deleteTx);
    rerender();
    return;
  }
  const toggle = event.target.closest("[data-toggle-bill]");
  if (toggle) {
    const bill = store.billsFor(month).find((b) => b.id === toggle.dataset.toggleBill);
    if (bill) store.setBillPaid(month, bill.id, !bill.paid);
    rerender();
    return;
  }
  const reset = event.target.closest("[data-reset]");
  if (reset) {
    store.reset();
    month = currentMonthKey();
    rerender();
  }
});

view.addEventListener("input", (event) => {
  if (event.target.id === "filter-kind" || event.target.id === "filter-category" || event.target.id === "filter-search") {
    applyTxFilters();
  }
  if (event.target.id === "tx-kind") {
    const select = document.getElementById("tx-category");
    if (select) select.disabled = event.target.value === "income";
  }
});

view.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.id === "add-tx-form") {
    const result = buildTransaction(form);
    if (result.error) {
      showMessage(document.getElementById("tx-error"), document.getElementById("tx-ok"), result.error, false);
      return;
    }
    store.addTransaction(month, result.tx);
    rerender();
    const ok = document.getElementById("tx-ok");
    if (ok) ok.hidden = false;
  } else if (form.id === "add-bill-form") {
    const result = buildBill(form);
    if (result.error) {
      showMessage(document.getElementById("bill-error"), document.getElementById("bill-ok"), result.error, false);
      return;
    }
    store.addBill(month, result.bill);
    rerender();
    const ok = document.getElementById("bill-ok");
    if (ok) ok.hidden = false;
  } else if (form.id === "budget-form") {
    const result = readBudgets(form);
    if (result.error) {
      showMessage(document.getElementById("budget-error"), document.getElementById("budget-ok"), result.error, false);
      return;
    }
    for (const [id, amount] of Object.entries(result.updates)) store.setBudget(id, amount);
    rerender();
    const ok = document.getElementById("budget-ok");
    if (ok) ok.hidden = false;
  } else if (form.id === "savings-form") {
    const result = readSavings(form);
    if (result.error) {
      showMessage(document.getElementById("savings-error"), document.getElementById("savings-ok"), result.error, false);
      return;
    }
    store.setSavingsTarget(result.amount);
    rerender();
    const ok = document.getElementById("savings-ok");
    if (ok) ok.hidden = false;
  }
});

window.addEventListener("hashchange", route);

store.init();
if (month !== monthKey(CURRENT_YEAR, CURRENT_MONTH)) month = monthKey(CURRENT_YEAR, CURRENT_MONTH);
route();

// Store: the seed month plus the user's changes. Changes live in
// localStorage under one key, so the site still shows the full sample
// month on a first load, before anything is stored. Reset clears the
// stored changes and brings the seed back.

import { CATEGORIES, SEED_BILLS, SEED_MONTHS, SAVINGS_TARGET } from "./seed.js";
import { monthKey } from "./money.js";

const STORAGE_KEY = "hearth-budget-v1";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStored(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the page keeps working for this visit.
  }
}

export const store = {
  state: null,

  init() {
    const stored = loadStored();
    this.state = {
      budgets: stored.budgets || {},
      added: stored.added || {},
      deleted: stored.deleted || [],
      billPaid: stored.billPaid || {},
      addedBills: stored.addedBills || {},
      savingsTarget: stored.savingsTarget || SAVINGS_TARGET,
    };
    return this;
  },

  persist() {
    saveStored(this.state);
  },

  reset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing stored, or storage blocked.
    }
    this.state = {
      budgets: {},
      added: {},
      deleted: [],
      billPaid: {},
      addedBills: {},
      savingsTarget: SAVINGS_TARGET,
    };
  },

  budgetFor(categoryId) {
    const base = CATEGORIES.find((c) => c.id === categoryId);
    if (!base) return 0;
    const stored = this.state.budgets[categoryId];
    return typeof stored === "number" ? stored : base.budget;
  },

  setBudget(categoryId, amount) {
    this.state.budgets[categoryId] = amount;
    this.persist();
  },

  // All transactions of a month: seed income and expenses, plus what
  // the user added, minus what the user deleted. Newest first.
  transactionsFor(key) {
    const seed = SEED_MONTHS[key] || { income: [], expenses: [] };
    const added = this.state.added[key] || [];
    const deleted = new Set(this.state.deleted);
    const all = [...seed.income, ...seed.expenses, ...added]
      .filter((t) => !deleted.has(t.id));
    all.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    return all;
  },

  monthTotals(key) {
    const list = this.transactionsFor(key);
    let income = 0;
    let spent = 0;
    const byCategory = {};
    for (const t of list) {
      if (t.kind === "income") {
        income += t.amount;
      } else {
        spent += t.amount;
        byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
      }
    }
    return { income, spent, byCategory, count: list.length };
  },

  addTransaction(key, tx) {
    if (!this.state.added[key]) this.state.added[key] = [];
    this.state.added[key].push(tx);
    this.persist();
  },

  deleteTransaction(id) {
    this.state.deleted.push(id);
    this.persist();
  },

  billsFor(key) {
    const seed = clone(SEED_BILLS[key] || []);
    const added = this.state.addedBills[key] || [];
    const list = [...seed, ...added];
    for (const bill of list) {
      const override = this.state.billPaid[key + ":" + bill.id];
      if (typeof override === "boolean") bill.paid = override;
    }
    list.sort((a, b) => a.dueDay - b.dueDay);
    return list;
  },

  setBillPaid(key, billId, paid) {
    this.state.billPaid[key + ":" + billId] = paid;
    this.persist();
  },

  addBill(key, bill) {
    if (!this.state.addedBills[key]) this.state.addedBills[key] = [];
    this.state.addedBills[key].push(bill);
    this.persist();
  },

  setSavingsTarget(amount) {
    this.state.savingsTarget = amount;
    this.persist();
  },
};

export function currentMonthKey() {
  const now = new Date();
  return monthKey(now.getFullYear(), now.getMonth());
}

export function shiftMonth(key, delta) {
  const parts = key.split("-");
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1 + delta, 1);
  return monthKey(date.getFullYear(), date.getMonth());
}

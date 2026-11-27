// Charts: category spending as plain HTML bars. No library, no
// canvas, no network. A bar's width is spent over budget, capped at
// full width, and over-budget bars turn terracotta.

import { CATEGORIES } from "./seed.js";
import { formatUSD } from "./money.js";
import { store } from "./store.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function categoryBars(byCategory) {
  const rows = CATEGORIES.map((category) => {
    const budget = store.budgetFor(category.id);
    const spent = byCategory[category.id] || 0;
    // The bar caps at full width, but the figure stays honest: a
    // category at 105 percent says 105 percent.
    const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
    const width = Math.min(100, pct);
    const over = spent - budget;
    const fillClass = over > 0 ? "bar-fill over" : "bar-fill";
    const foot = over > 0
      ? '<span class="over-text">' + formatUSD(over) + " over budget</span>"
      : formatUSD(Math.max(0, budget - spent)) + " left of " + formatUSD(budget);
    return (
      '<div class="bar-row">' +
      '<div class="bar-head"><span class="bar-name">' + escapeHtml(category.label) + '</span>' +
      '<span class="bar-figures"><strong>' + formatUSD(spent) + "</strong> of " + formatUSD(budget) + "</span></div>" +
      '<div class="bar-track" role="img" aria-label="' + escapeHtml(category.label) + " spent " + formatUSD(spent) + " of " + formatUSD(budget) + '">' +
      '<div class="' + fillClass + '" style="width:' + width + '%"></div></div>' +
      '<div class="bar-foot">' + pct + "% used. " + foot + "</div>" +
      "</div>"
    );
  });
  return rows.join("");
}

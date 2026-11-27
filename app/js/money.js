// Money and calendar helpers. Every figure on the site goes through
// formatUSD so dollars always look the same, and the daily allowance
// always divides the same way: remaining budget over days left.

export const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatUSD(value) {
  return usd.format(value);
}

export function monthKey(year, month) {
  return year + "-" + String(month + 1).padStart(2, "0");
}

export function monthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Days left in the month, counting today. A month that already ended
// has none left; a future month has all of them.
export function daysLeft(year, month, today) {
  const total = daysInMonth(year, month);
  if (year === today.getFullYear() && month === today.getMonth()) {
    return total - today.getDate() + 1;
  }
  if (year < today.getFullYear() || (year === today.getFullYear() && month < today.getMonth())) {
    return 0;
  }
  return total;
}

// Daily spending allowance: what is left of the month's planned
// spending, split over the days that are left. Never below zero.
export function dailyAllowance(planned, spent, left) {
  if (left <= 0) return 0;
  return Math.max(0, (planned - spent) / left);
}

export function parseAmount(raw) {
  const value = Number.parseFloat(String(raw).replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
}

export function shortDate(iso) {
  const parts = iso.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
    .toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

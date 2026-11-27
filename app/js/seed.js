// Seed data: one complete sample household month (November 2026),
// the month before it, and an empty month ahead. The figures are a
// realistic made-up household, not any real family. They are the
// starting point only: every change the user makes is stored on top
// of them, and the Plan page can reset back to this seed.

export const CURRENT_YEAR = 2026;
export const CURRENT_MONTH = 10; // November, zero based

export const SAVINGS_TARGET = 800;

export const CATEGORIES = [
  { id: "housing", label: "Housing", budget: 1450 },
  { id: "groceries", label: "Groceries", budget: 640 },
  { id: "utilities", label: "Utilities", budget: 210 },
  { id: "transport", label: "Transport", budget: 320 },
  { id: "dining", label: "Dining out", budget: 180 },
  { id: "household", label: "Household", budget: 150 },
  { id: "kids", label: "Kids", budget: 220 },
  { id: "health", label: "Health", budget: 180 },
  { id: "fun", label: "Fun", budget: 120 },
];

export function plannedTotal() {
  return CATEGORIES.reduce((sum, c) => sum + c.budget, 0);
}

export const SEED_MONTHS = {
  "2026-11": {
    income: [
      { id: "nov-inc-1", date: "2026-11-01", label: "Paycheck", category: "income", amount: 4850, kind: "income" },
      { id: "nov-inc-2", date: "2026-11-14", label: "Weekend repair work", category: "income", amount: 620, kind: "income" },
    ],
    expenses: [
      { id: "nov-01", date: "2026-11-01", label: "Rent", category: "housing", amount: 1450, kind: "expense" },
      { id: "nov-02", date: "2026-11-01", label: "Bus pass, monthly", category: "transport", amount: 65, kind: "expense" },
      { id: "nov-03", date: "2026-11-02", label: "Green Valley Market", category: "groceries", amount: 142.3, kind: "expense" },
      { id: "nov-04", date: "2026-11-03", label: "Fuel, Route 9 station", category: "transport", amount: 48, kind: "expense" },
      { id: "nov-05", date: "2026-11-04", label: "School supplies", category: "kids", amount: 86, kind: "expense" },
      { id: "nov-06", date: "2026-11-05", label: "City Power", category: "utilities", amount: 96.4, kind: "expense" },
      { id: "nov-07", date: "2026-11-06", label: "Corner noodle house", category: "dining", amount: 34.5, kind: "expense" },
      { id: "nov-08", date: "2026-11-07", label: "Green Valley Market", category: "groceries", amount: 96.75, kind: "expense" },
      { id: "nov-09", date: "2026-11-07", label: "Pharmacy", category: "health", amount: 35, kind: "expense" },
      { id: "nov-10", date: "2026-11-08", label: "Water bill", category: "utilities", amount: 42.1, kind: "expense" },
      { id: "nov-11", date: "2026-11-08", label: "Cinema, Saturday matinee", category: "fun", amount: 24, kind: "expense" },
      { id: "nov-12", date: "2026-11-09", label: "Cleaning supplies", category: "household", amount: 58.9, kind: "expense" },
      { id: "nov-13", date: "2026-11-10", label: "Internet", category: "utilities", amount: 59, kind: "expense" },
      { id: "nov-14", date: "2026-11-11", label: "Fuel, Route 9 station", category: "transport", amount: 52.3, kind: "expense" },
      { id: "nov-15", date: "2026-11-12", label: "Green Valley Market", category: "groceries", amount: 128.4, kind: "expense" },
      { id: "nov-16", date: "2026-11-13", label: "Pizza night", category: "dining", amount: 28.9, kind: "expense" },
      { id: "nov-17", date: "2026-11-14", label: "Dentist copay", category: "health", amount: 60, kind: "expense" },
      { id: "nov-18", date: "2026-11-15", label: "Phone plan", category: "utilities", amount: 45, kind: "expense" },
      { id: "nov-19", date: "2026-11-15", label: "Kids shoes", category: "kids", amount: 45, kind: "expense" },
      { id: "nov-20", date: "2026-11-16", label: "Hardware store, light bulbs", category: "household", amount: 34.2, kind: "expense" },
      { id: "nov-21", date: "2026-11-17", label: "School trip fee", category: "kids", amount: 62.5, kind: "expense" },
      { id: "nov-22", date: "2026-11-18", label: "Green Valley Market", category: "groceries", amount: 87.2, kind: "expense" },
      { id: "nov-23", date: "2026-11-18", label: "Streaming, monthly", category: "fun", amount: 15.99, kind: "expense" },
      { id: "nov-24", date: "2026-11-19", label: "Fuel, Route 9 station", category: "transport", amount: 44.75, kind: "expense" },
      { id: "nov-25", date: "2026-11-20", label: "Lunch with coworkers", category: "dining", amount: 41.2, kind: "expense" },
      { id: "nov-26", date: "2026-11-21", label: "Hardware store, batteries", category: "household", amount: 21.4, kind: "expense" },
      { id: "nov-27", date: "2026-11-21", label: "Bookstore", category: "fun", amount: 18.5, kind: "expense" },
      { id: "nov-28", date: "2026-11-22", label: "Parking, downtown", category: "transport", amount: 12, kind: "expense" },
      { id: "nov-29", date: "2026-11-23", label: "Green Valley Market", category: "groceries", amount: 154.6, kind: "expense" },
      { id: "nov-30", date: "2026-11-24", label: "Takeaway dinner", category: "dining", amount: 22.75, kind: "expense" },
      { id: "nov-31", date: "2026-11-25", label: "Green Valley Market", category: "groceries", amount: 61.15, kind: "expense" },
    ],
  },
  "2026-10": {
    income: [
      { id: "oct-inc-1", date: "2026-10-01", label: "Paycheck", category: "income", amount: 4850, kind: "income" },
      { id: "oct-inc-2", date: "2026-10-16", label: "Weekend repair work", category: "income", amount: 540, kind: "income" },
    ],
    expenses: [
      { id: "oct-01", date: "2026-10-01", label: "Rent", category: "housing", amount: 1450, kind: "expense" },
      { id: "oct-02", date: "2026-10-03", label: "Green Valley Market", category: "groceries", amount: 210.4, kind: "expense" },
      { id: "oct-03", date: "2026-10-05", label: "City Power", category: "utilities", amount: 92.1, kind: "expense" },
      { id: "oct-04", date: "2026-10-07", label: "Fuel, Route 9 station", category: "transport", amount: 58.2, kind: "expense" },
      { id: "oct-05", date: "2026-10-10", label: "Green Valley Market", category: "groceries", amount: 188.6, kind: "expense" },
      { id: "oct-06", date: "2026-10-12", label: "School books", category: "kids", amount: 98, kind: "expense" },
      { id: "oct-07", date: "2026-10-14", label: "Dentist checkup", category: "health", amount: 120, kind: "expense" },
      { id: "oct-08", date: "2026-10-17", label: "Green Valley Market", category: "groceries", amount: 199.2, kind: "expense" },
      { id: "oct-09", date: "2026-10-19", label: "Bus pass, monthly", category: "transport", amount: 65, kind: "expense" },
      { id: "oct-10", date: "2026-10-21", label: "Takeaway dinner", category: "dining", amount: 52.75, kind: "expense" },
      { id: "oct-11", date: "2026-10-24", label: "Kids clothes", category: "kids", amount: 78, kind: "expense" },
      { id: "oct-12", date: "2026-10-26", label: "Fuel, Route 9 station", category: "transport", amount: 49.6, kind: "expense" },
      { id: "oct-13", date: "2026-10-28", label: "Hardware store", category: "household", amount: 98.75, kind: "expense" },
      { id: "oct-14", date: "2026-10-29", label: "Cinema, Saturday matinee", category: "fun", amount: 42, kind: "expense" },
      { id: "oct-15", date: "2026-10-30", label: "Water bill", category: "utilities", amount: 41.2, kind: "expense" },
      { id: "oct-16", date: "2026-10-30", label: "Internet", category: "utilities", amount: 55, kind: "expense" },
      { id: "oct-17", date: "2026-10-31", label: "Fuel, Route 9 station", category: "transport", amount: 92.6, kind: "expense" },
      { id: "oct-18", date: "2026-10-31", label: "Lunch with coworkers", category: "dining", amount: 38.4, kind: "expense" },
      { id: "oct-19", date: "2026-10-31", label: "Bookstore", category: "fun", amount: 46.6, kind: "expense" },
      { id: "oct-20", date: "2026-10-31", label: "Pizza night", category: "dining", amount: 50.95, kind: "expense" },
    ],
  },
  "2026-12": { income: [], expenses: [] },
};

// Recurring bills, one list per month. A bill is paid when its matching
// money has actually gone out, so the paid flags line up with the
// transactions above for November.
export const SEED_BILLS = {
  "2026-11": [
    { id: "bill-rent", name: "Rent", amount: 1450, dueDay: 1, paid: true },
    { id: "bill-power", name: "City Power", amount: 96.4, dueDay: 5, paid: true },
    { id: "bill-water", name: "Water", amount: 42.1, dueDay: 8, paid: true },
    { id: "bill-internet", name: "Internet", amount: 59, dueDay: 10, paid: true },
    { id: "bill-phone", name: "Phone plan", amount: 45, dueDay: 15, paid: true },
    { id: "bill-stream", name: "Streaming", amount: 15.99, dueDay: 18, paid: true },
    { id: "bill-gym", name: "Gym", amount: 29, dueDay: 20, paid: false },
    { id: "bill-insurance", name: "Home insurance", amount: 112, dueDay: 25, paid: false },
  ],
  "2026-10": [
    { id: "bill-rent", name: "Rent", amount: 1450, dueDay: 1, paid: true },
    { id: "bill-power", name: "City Power", amount: 92.1, dueDay: 5, paid: true },
    { id: "bill-water", name: "Water", amount: 41.2, dueDay: 30, paid: true },
    { id: "bill-internet", name: "Internet", amount: 55, dueDay: 30, paid: true },
    { id: "bill-phone", name: "Phone plan", amount: 45, dueDay: 15, paid: true },
    { id: "bill-stream", name: "Streaming", amount: 15.99, dueDay: 18, paid: true },
    { id: "bill-gym", name: "Gym", amount: 29, dueDay: 20, paid: true },
    { id: "bill-insurance", name: "Home insurance", amount: 112, dueDay: 25, paid: true },
  ],
  "2026-12": [
    { id: "bill-rent", name: "Rent", amount: 1450, dueDay: 1, paid: false },
    { id: "bill-power", name: "City Power", amount: 96.4, dueDay: 5, paid: false },
    { id: "bill-water", name: "Water", amount: 42.1, dueDay: 8, paid: false },
    { id: "bill-internet", name: "Internet", amount: 59, dueDay: 10, paid: false },
    { id: "bill-phone", name: "Phone plan", amount: 45, dueDay: 15, paid: false },
    { id: "bill-stream", name: "Streaming", amount: 15.99, dueDay: 18, paid: false },
    { id: "bill-gym", name: "Gym", amount: 29, dueDay: 20, paid: false },
    { id: "bill-insurance", name: "Home insurance", amount: 112, dueDay: 25, paid: false },
  ],
};

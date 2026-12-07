export const expenses = [
  { id: 1, category: "food", amount: 450 },
  { id: 2, category: "travel", amount: 1200 },
  { id: 3, category: "shopping", amount: 2500 },
  { id: 4, category: "food", amount: 800 },
  { id: 5, category: "entertainment", amount: 1500 },
  { id: 6, category: "travel", amount: 600 },
  { id: 7, category: "food", amount: 950 },
  { id: 8, category: "shopping", amount: 3000 },
  { id: 9, category: "utilities", amount: 1800 },
  { id: 10, category: "entertainment", amount: 700 },
];

export const monthlyBudget = 20000;

export function getTotalExpenses() {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function getCategoryExpenses(category) {
  const name = String(category ?? "").trim().toLowerCase();
  const matching = expenses.filter((expense) => expense.category === name);

  if (matching.length === 0) {
    return {
      found: false,
      category: name,
      message: "No expenses are recorded for this category.",
      recordedCategories: [...new Set(expenses.map((expense) => expense.category))],
    };
  }

  const total = matching.reduce((sum, expense) => sum + expense.amount, 0);

  return { found: true, category: name, total, numberOfExpenses: matching.length, currency: "INR" };
}

export function getExpenseBreakdown() {
  const breakdown = {};

  for (const expense of expenses) {
    breakdown[expense.category] = (breakdown[expense.category] ?? 0) + expense.amount;
  }

  const sorted = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  const highest = sorted[0];

  return {
    currency: "INR",
    breakdown,
    highestCategory: highest ? highest[0] : null,
    highestAmount: highest ? highest[1] : 0,
  };
}

export function getBudgetStatus(proposedAmount) {
  const totalSpent = getTotalExpenses();
  const remaining = monthlyBudget - totalSpent;

  const status = { currency: "INR", monthlyBudget, totalSpent, remaining };

  if (proposedAmount !== undefined) {
    status.proposedAmount = proposedAmount;
    status.withinBudget = proposedAmount <= remaining;
    status.exceedsBudgetBy = Math.max(0, proposedAmount - remaining);
    status.remainingAfterProposedAmount = remaining - proposedAmount;
  }

  return status;
}

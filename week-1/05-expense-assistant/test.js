import assert from "node:assert";
import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
} from "./expenses.js";

assert.strictEqual(getTotalExpenses(), 13500);

assert.strictEqual(getCategoryExpenses("food").total, 2200);
assert.strictEqual(getCategoryExpenses(" Travel ").total, 1800);
assert.strictEqual(getCategoryExpenses("rent").found, false);

const breakdown = getExpenseBreakdown();
assert.deepStrictEqual(breakdown.breakdown, {
  food: 2200,
  travel: 1800,
  shopping: 5500,
  entertainment: 2200,
  utilities: 1800,
});
assert.strictEqual(breakdown.highestCategory, "shopping");
assert.strictEqual(breakdown.highestAmount, 5500);

const status = getBudgetStatus();
assert.strictEqual(status.totalSpent, 13500);
assert.strictEqual(status.remaining, 6500);

const bigPurchase = getBudgetStatus(8000);
assert.strictEqual(bigPurchase.withinBudget, false);
assert.strictEqual(bigPurchase.exceedsBudgetBy, 1500);

const smallPurchase = getBudgetStatus(2000);
assert.strictEqual(smallPurchase.withinBudget, true);
assert.strictEqual(smallPurchase.exceedsBudgetBy, 0);

console.log("All expense tests passed");

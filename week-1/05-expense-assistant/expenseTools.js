import { tool } from "@langchain/core/tools";
import { z } from "zod";
import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
} from "./expenses.js";

export const totalExpensesTool = tool(
  async () => {
    console.log("Tool executed: get_total_expenses");
    return JSON.stringify({ currency: "INR", totalExpenses: getTotalExpenses() });
  },
  {
    name: "get_total_expenses",
    description: "Get the total amount spent this month in INR.",
    schema: z.object({}),
  },
);

export const categoryExpensesTool = tool(
  async ({ category }) => {
    console.log("Tool executed: get_category_expenses, category =", category);
    return JSON.stringify(getCategoryExpenses(category));
  },
  {
    name: "get_category_expenses",
    description:
      "Get the total spent in one category in INR. Recorded categories: food, travel, shopping, entertainment, utilities. Returns not found for other categories.",
    schema: z.object({
      category: z.string().describe("Expense category such as food, travel, shopping, entertainment or utilities"),
    }),
  },
);

export const expenseBreakdownTool = tool(
  async () => {
    console.log("Tool executed: get_expense_breakdown");
    return JSON.stringify(getExpenseBreakdown());
  },
  {
    name: "get_expense_breakdown",
    description:
      "Get spending grouped by category in INR, with the highest spending category. Use it to see where money goes or to give saving suggestions.",
    schema: z.object({}),
  },
);

export const budgetStatusTool = tool(
  async ({ proposedAmount }) => {
    console.log("Tool executed: get_budget_status, proposedAmount =", proposedAmount);
    return JSON.stringify(getBudgetStatus(proposedAmount));
  },
  {
    name: "get_budget_status",
    description:
      "Get the monthly budget, total spent and remaining balance in INR. If the user asks whether they can spend a certain amount, pass it as proposedAmount to get exact numbers.",
    schema: z.object({
      proposedAmount: z
        .number()
        .positive()
        .optional()
        .describe("Optional extra amount in INR the user is thinking of spending"),
    }),
  },
);

export const expenseTools = [
  totalExpensesTool,
  categoryExpensesTool,
  expenseBreakdownTool,
  budgetStatusTool,
];

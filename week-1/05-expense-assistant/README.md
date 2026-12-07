# Assignment 05 — AI Smart Expense Assistant

An agent with four custom tools. All calculations are done in JavaScript (`expenses.js`), not by the AI.

| Tool | Purpose |
| --- | --- |
| get_total_expenses | Total spent |
| get_category_expenses | Total for one category |
| get_expense_breakdown | Spending by category and the highest category |
| get_budget_status | Budget, spent, remaining. Optional `proposedAmount` checks an extra purchase |

## Setup

```
npm install
cp .env.example .env
npm test
npm start
```

`npm test` checks the calculations against the reference table without calling the AI. Put your free Gemini key in `.env`.

## Endpoint

`POST http://localhost:3005/expenses/chat`

```json
{ "prompt": "Where am I spending the most money and how much budget is left?" }
```

Success: HTTP 200 `{ "response": "..." }`
Invalid input: HTTP 400. AI failure or empty answer: HTTP 502.

The terminal prints `Tool executed: ...` for every tool call.

## Test requests

| # | prompt | Expected |
| --- | --- | --- |
| 1 | How much have I spent? | INR 13,500 |
| 2 | How much did I spend on food? | INR 2,200 |
| 3 | Which category is highest? | Shopping |
| 4 | How much budget remains? | INR 6,500 |
| 5 | Can I spend another INR 8,000? | Exceeds budget by INR 1,500 |
| 6 | How can I reduce expenses? | Suggestions based on the breakdown |
| 7 | How much did I spend on rent? | No recorded category |
| 8 | Where do I spend the most and how much is left? | Two tool calls |

## Screenshots

![total-spent](screenshots/01-total-spent.png)
![food-spend](screenshots/02-food-spend.png)
![highest-category](screenshots/03-highest-category.png)
![budget-remaining](screenshots/04-budget-remaining.png)
![spend-another-8000](screenshots/05-spend-another-8000.png)
![reduce-expenses](screenshots/06-reduce-expenses.png)
![rent-spend](screenshots/07-rent-spend.png)
![combined-question](screenshots/08-combined-question.png)

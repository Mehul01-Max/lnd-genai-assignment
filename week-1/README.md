# Week 1 Assignments

Each assignment is a separate Node.js + Express backend.

| # | Assignment | Port |
| --- | --- | --- |
| 01 | [Customer Support Assistant](01-customer-support) | 3001 |
| 02 | [Interview Feedback System](02-interview-evaluator) | 3002 |
| 03 | [Career Research Assistant](03-career-research) | 3003 |
| 04 | [University Helpdesk Agent](04-university-helpdesk) | 3004 |
| 05 | [Smart Expense Assistant](05-expense-assistant) | 3005 |
| 06 | [Shopping Advisor Agent](06-shopping-advisor) | 3006 |

## Free APIs used

- Gemini API key from Google AI Studio (free tier)
- Tavily API key (free tier), only for assignments 03 and 06

## Setup for any assignment

```
cd <assignment-folder>
npm install
cp .env.example .env
npm start
```

Open `.env` and paste your own keys. Never commit `.env`.

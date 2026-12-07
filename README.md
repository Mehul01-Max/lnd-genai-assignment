# LnD GenAI Assignments

Week 1 assignments for the AI Engineering course. Each assignment is a separate Node.js + Express backend.

| # | Assignment | Port |
| --- | --- | --- |
| 01 | [Customer Support Assistant](week-1/01-customer-support) | 3001 |
| 02 | [Interview Feedback System](week-1/02-interview-evaluator) | 3002 |
| 03 | [Career Research Assistant](week-1/03-career-research) | 3003 |
| 04 | [University Helpdesk Agent](week-1/04-university-helpdesk) | 3004 |
| 05 | [Smart Expense Assistant](week-1/05-expense-assistant) | 3005 |
| 06 | [Shopping Advisor Agent](week-1/06-shopping-advisor) | 3006 |

## Free APIs used

- Gemini API key from Google AI Studio (free tier)
- Tavily API key (free tier), only for assignments 03 and 06

## Setup for any assignment

```
cd week-1/<assignment-folder>
npm install
cp .env.example .env
npm start
```

Open `.env` and paste your own keys. Never commit `.env`.

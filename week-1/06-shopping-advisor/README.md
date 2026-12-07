# Assignment 06 — AI Shopping Advisor and Market Comparison Agent

One agent with three custom store tools and Tavily web search.

| Tool | Type | Purpose |
| --- | --- | --- |
| search_product | Custom | Find a store product by name |
| filter_products | Custom | Filter by category, max price (inclusive) and min RAM in JavaScript |
| check_stock | Custom | Check availability |
| tavily_search | External | Online prices and specifications, only for research or comparison |

## Setup

```
npm install
cp .env.example .env
npm test
npm start
```

`npm test` checks the store logic without calling the AI. Put your free Gemini key and free Tavily key in `.env`.

## Endpoint

`POST http://localhost:3006/shopping/chat`

```json
{ "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?" }
```

Success: HTTP 200 `{ "response": "..." }`
Invalid input: HTTP 400. AI failure or empty answer: HTTP 502.

The terminal prints `Tool executed: ...` for store tools and `Tool called: tavily_search ...` when web search is used.

## Test requests

| # | prompt | Expected |
| --- | --- | --- |
| 1 | What is the price of MacBook Air? | INR 90,000, no web search |
| 2 | Show laptops under or equal to INR 60,000 | Lenovo, ASUS, Dell with Dell out of stock |
| 3 | Is Dell Inspiron available? | Out of stock |
| 4 | Recommend an available 16GB laptop within INR 60,000 | ASUS Vivobook |
| 5 | Compare ASUS Vivobook with online prices | Store tool and Tavily, model uncertainty mentioned |
| 6 | I need a laptop and accessories within INR 60,000 | Several tool calls, budget-aware |
| 7 | What is an operating system? | Direct answer, no tool |
| 8 | (empty prompt) | HTTP 400 |

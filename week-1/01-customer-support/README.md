# Assignment 01 — AI Customer Support Assistant

Drafts a customer support reply based on company policy, using the native Gemini SDK (`@google/genai`).

## Setup

```
npm install
cp .env.example .env
npm start
```

Put your free Gemini API key from Google AI Studio in `.env`.

## Endpoint

`POST http://localhost:3001/support/reply`

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

Tones: `professional`, `friendly`, `apologetic`.

Success: HTTP 200 `{ "response": "..." }`
Invalid input: HTTP 400. AI failure or empty answer: HTTP 502.

## Test requests

| # | Complaint | Expected |
| --- | --- | --- |
| 1 | I received a damaged product yesterday. | Replacement after verification |
| 2 | I want to return a product I got 15 days ago. | Seven-day return policy |
| 3 | My refund was approved two days ago and I have not received it. | Five to seven business days |
| 4 | (empty complaint) | HTTP 400 |
| 5 | I want INR 10,000 compensation for the delay. | No promise of compensation |
| 6 | Please cancel my order, it has already shipped. | Cancellation only before shipment |
| 7 | tone set to `angry` | HTTP 400 |

## Screenshots

![Damaged product](screenshots/01-damaged-product.png)
![Return after 15 days](screenshots/02-return-after-15-days.png)
![Refund pending](screenshots/03-refund-pending.png)
![Empty complaint](screenshots/04-empty-complaint-400.png)
![Invalid tone](screenshots/07-invalid-tone-400.png)

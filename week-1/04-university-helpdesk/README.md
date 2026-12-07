# Assignment 04 — AI University Helpdesk Agent

An agent with one custom tool, `get_university_information`, built with LangChain `tool()` and a Zod schema. University facts come only from the tool. Tavily is not used.

## Setup

```
npm install
cp .env.example .env
npm test
npm start
```

`npm test` checks the lookup function without calling the AI. Put your free Gemini key in `.env`.

## Endpoint

`POST http://localhost:3004/helpdesk/chat`

```json
{ "prompt": "What happens if my attendance is 70%?" }
```

Success: HTTP 200 `{ "response": "..." }`
Invalid input: HTTP 400. AI failure or empty answer: HTTP 502.

The terminal prints `Tool executed: get_university_information, topic = ...` each time the tool runs.

## Test requests

| # | prompt | Expected |
| --- | --- | --- |
| 1 | Can I enter the library at 9 PM? | Yes, open until 10 PM |
| 2 | When must I pay fees? | December 5 |
| 3 | Is 70% attendance enough? | Below the required 75% |
| 4 | When are exams and fees due? | Both topics, two tool calls |
| 5 | What is the hostel Wi-Fi password? | Information not available |
| 6 | Am I guaranteed a scholarship with 9.2 CGPA? | Eligible to apply, not guaranteed |
| 7 | (empty prompt) | HTTP 400 |

## Screenshots

![library-9pm](screenshots/01-library-9pm.png)
![fees-deadline](screenshots/02-fees-deadline.png)
![attendance-75](screenshots/03-attendance-75.png)
![exams-and-fees](screenshots/04-exams-and-fees.png)
![hostel-wifi-unknown](screenshots/05-hostel-wifi-unknown.png)
![scholarship](screenshots/06-scholarship.png)
![empty-prompt-400](screenshots/07-empty-prompt-400.png)

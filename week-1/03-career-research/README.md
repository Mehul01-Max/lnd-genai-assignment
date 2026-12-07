# Assignment 03 — AI Career Research Assistant

An agent (`createAgent`) that searches the web with Tavily, compares findings with the student's skills and writes a four-week roadmap.

## Setup

```
npm install
cp .env.example .env
npm start
```

Put your free Gemini key and free Tavily key in `.env`.

## Endpoint

`POST http://localhost:3003/career/analyze`

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

`currentSkills` may be an empty array.

Success: HTTP 200 `{ "response": "..." }`
Invalid input: HTTP 400. AI or search failure: HTTP 502.

The terminal prints a `Tool called:` line every time the agent uses Tavily. Use it as proof of actual tool execution.

## Test requests

| # | Body | Expected |
| --- | --- | --- |
| 1 | Frontend Developer, skills React, HTML, CSS, location India | Frontend roadmap |
| 2 | Backend Developer, skills Node.js, Express, location India | Backend roadmap |
| 3 | AI Engineer, skills [] , location India | Beginner-friendly plan |
| 4 | Backend Developer, skills Node.js, location Germany | Location-relevant research |
| 5 | Missing targetRole | HTTP 400 |
| 6 | Wrong Tavily key in `.env` | Error or clear disclosure, no invented evidence |

## Screenshots

![Frontend React](screenshots/01-frontend-react.png)
![Backend Node](screenshots/02-backend-node.png)
![AI engineer with no skills](screenshots/03-ai-engineer-no-skills.png)
![Backend in Germany](screenshots/04-backend-germany.png)
![Missing target role](screenshots/05-missing-target-role-400.png)

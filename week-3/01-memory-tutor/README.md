# Assignment 01 — Memory-Enabled Coding Tutor

Coding tutor backend built in three stages so each can be tested on its own:

1. `POST /api/tutor/stateless` sends only system prompt + current prompt.
2. `POST /api/tutor/array-chat` uses one global array (`memory/arrayMemory.js`) shared by everyone, to show why that is unsafe.
3. `POST /api/tutor/chat` uses a `Map` keyed by conversation ID (`memory/mapMemory.js`).

## Setup

```
npm install
cp .env.example .env
npm test
npm start
```

Runs on http://localhost:4301. `npm test` runs Node test runner tests for the Map memory service (bonus). The terminal prints the exact messages sent to the model for every call.

## API

`POST /api/tutor/chat`

```json
{ "conversationId": "chat-1", "prompt": "I am a beginner learning closures. Explain with a small example." }
```

200 `{ "conversationId": "chat-1", "response": "..." }`

`DELETE /api/tutor/conversations/:id` → 204, clears only that conversation.

IDs must be 1–100 letters, digits, hyphens or underscores. Errors: 400 invalid id or empty prompt, 502 model failure.

## How memory works

The model is stateless. The controller loads the matching history, builds `[system, ...history, current prompt]` and calls LangChain. The user and assistant messages are stored only after a non-empty reply, so the current prompt appears once and a failed call leaves history unchanged.

## Limits

- An ID only separates histories; it is not authentication. Anyone who knows an ID can use it.
- The Map lives in RAM, so a restart loses everything.
- History grows without limit and every turn sends all of it to the model.
- Two requests on the same ID at the same time can both read the old history.

## Tested scenarios

| # | Scenario | Result |
| --- | --- | --- |
| 1 | Stateless follow-up | model does not know the language |
| 2 | Global array, two students | A gets B's answer (Python) |
| 3 | Chat A JavaScript / chat B Python | each recalls its own |
| 4 | Simplify previous example | uses previous assistant reply |
| 5 | Clear chat A | A empty, B unaffected |
| 6 | Missing id / empty prompt / bad id | 400 |
| 7 | Invalid Gemini key | 502, failed turn not stored |
| 8 | Restart backend | history gone |

## Screenshots

![01-stateless-forgets](screenshots/01-stateless-forgets.png)
![02-global-array-mixes-users](screenshots/02-global-array-mixes-users.png)
![03-chat-a-set-javascript](screenshots/03-chat-a-set-javascript.png)
![04-chat-b-set-python](screenshots/04-chat-b-set-python.png)
![05-chat-a-recalls-javascript](screenshots/05-chat-a-recalls-javascript.png)
![06-chat-b-recalls-python](screenshots/06-chat-b-recalls-python.png)
![07-simplify-previous-example](screenshots/07-simplify-previous-example.png)
![08-clear-chat-a-204](screenshots/08-clear-chat-a-204.png)
![09-chat-a-after-clear](screenshots/09-chat-a-after-clear.png)
![10-chat-b-unaffected](screenshots/10-chat-b-unaffected.png)
![11-missing-id-400](screenshots/11-missing-id-400.png)
![12-empty-prompt-400](screenshots/12-empty-prompt-400.png)
![13-invalid-id-400](screenshots/13-invalid-id-400.png)
![14-model-failure-502](screenshots/14-model-failure-502.png)
![15-failure-trace](screenshots/15-failure-trace.png)
![16-terminal-trace](screenshots/16-terminal-trace.png)
![17-after-restart-forgets](screenshots/17-after-restart-forgets.png)

# Assignment 03 — Persistent AI Conversation History

The tutor from Assignment 01 with the Map replaced by MongoDB, so history survives a restart.

## Setup

```
npm install
cp .env.example .env
npm start
```

Runs on http://localhost:4303 and needs a local MongoDB.

## Data

| Collection | Fields |
| --- | --- |
| Conversation | `_id` (conversation id string), `title` (first prompt, 100 chars), createdAt, updatedAt |
| Message | `_id`, `conversationId`, `role` (user/assistant), `content`, timestamps |

Index on `{ conversationId: 1, createdAt: 1, _id: 1 }`. `conversationId` is a reference by convention, not an enforced foreign key.

## API

| Method | Path | Notes |
| --- | --- | --- |
| POST | /api/tutor/chat | same contract as Assignment 01 |
| GET | /api/conversations | `[{ id, title, updatedAt }]`, latest first |
| GET | /api/conversations/:id/messages | `{ conversationId, messages: [{ role, content }] }`, 404 if unknown |

Errors: 400 invalid input, 404 unknown conversation, 502 model failure, 500 database failure. The GET routes never call the model.

## How history is used

`memory/mongoMemory.js` loads messages for one id with `find`, sorted by `createdAt` then `_id`, using `lean()` and a projection, and maps them to `{ role, content }`. The controller sends `[system, ...history, prompt]` to the model. After a successful reply it upserts the conversation with `$setOnInsert` (title is only set the first time) and inserts both messages, awaiting both writes before responding.

The two writes are not atomic: if the message insert fails after the upsert, the conversation can exist with fewer messages and the client gets a 500.

## Limits

- IDs do not prove ownership; this is a local single-user classroom app.
- Two simultaneous turns on one id can both read the same history.
- History grows forever and all of it is sent to the model each turn.

## Tested scenarios

| # | Scenario | Result |
| --- | --- | --- |
| 1 | Fresh id, first turn | 1 conversation, 2 messages |
| 2 | Second turn | same conversation, 4 messages |
| 3 | Restart backend, same id | history still used |
| 4 | Different id | isolated |
| 5 | List conversations | titles, latest first |
| 6 | Read existing / unknown | ordered messages / 404 |
| 7 | Invalid input | 400 |
| 8 | Invalid Gemini key | 502, nothing written |
| 9 | MongoDB stopped | 500, no false success |

## Screenshots

![01-first-turn](screenshots/01-first-turn.png)
![02-db-after-first-turn](screenshots/02-db-after-first-turn.png)
![03-second-turn](screenshots/03-second-turn.png)
![04-db-after-second-turn](screenshots/04-db-after-second-turn.png)
![05-after-restart-remembers](screenshots/05-after-restart-remembers.png)
![06-different-id-isolated](screenshots/06-different-id-isolated.png)
![07-list-conversations](screenshots/07-list-conversations.png)
![08-read-messages](screenshots/08-read-messages.png)
![09-unknown-conversation-404](screenshots/09-unknown-conversation-404.png)
![10-invalid-input-400](screenshots/10-invalid-input-400.png)
![11-provider-failure-502](screenshots/11-provider-failure-502.png)
![12-db-after-provider-failure](screenshots/12-db-after-provider-failure.png)
![13-history-sent-to-model](screenshots/13-history-sent-to-model.png)
![14-database-down-500](screenshots/14-database-down-500.png)
![15-database-down-list-500](screenshots/15-database-down-list-500.png)
